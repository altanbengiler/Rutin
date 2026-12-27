package app.rutin.kisisel;
import org.json.*;
import java.time.*;
import java.time.temporal.ChronoUnit;

final class Recurring {
    static boolean has(JSONArray a,Object item){
        if(a!=null)for(int i=0;i<a.length();i++)if(item.equals(a.opt(i)))return true;
        return false;
    }
    static JSONObject version(JSONObject h,LocalDate d)throws Exception{
        JSONArray versions=h.optJSONArray("versions");
        JSONObject v=h;
        String from="";
        if(versions!=null)for(int i=0;i<versions.length();i++){
            JSONObject row=versions.getJSONObject(i);
            String date=row.getString("from");
            if(date.compareTo(d.toString())<=0&&date.compareTo(from)>=0){v=row;from=date;}
        }
        JSONObject rules=v.optJSONObject("dayRules");
        if(rules!=null){
            Object rule=rules.opt(String.valueOf(d.getDayOfWeek().getValue()%7));
            if(rule instanceof JSONArray)v=new JSONObject(v.toString()).put("slots",rule).put("target",((JSONArray)rule).length());
            else if(rule instanceof Number)v=new JSONObject(v.toString()).put("target",rule);
        }
        return v;
    }
    static boolean met(JSONObject data,JSONObject s,JSONObject h,LocalDate d)throws Exception{
        JSONObject v=version(h,d),checks=s.optJSONObject("checks");
        if(checks==null||!"flex".equals(v.optString("days")))return false;
        int goal=v.optInt("weekly",3),done=0;
        LocalDate first=d.minusDays(Math.floorMod(d.getDayOfWeek().getValue()-(data.optBoolean("sunday")?0:1),7));
        for(int i=0;i<7;i++){
            LocalDate day=first.plusDays(i);
            JSONObject map=checks.optJSONObject(day.toString()),plan=version(h,day);
            if(map==null||!"flex".equals(plan.optString("days"))||plan.optInt("weekly")!=goal)continue;
            String id=h.getString("id");
            if((map.optBoolean(id)?1:map.optDouble(id,0))>=plan.optDouble("target",1))done++;
        }
        return done>=goal;
    }
    static boolean scheduled(JSONObject s,JSONObject h,LocalDate d)throws Exception{
        String day=d.toString(),id=h.getString("id");
        if(day.compareTo(h.optString("activeTo","9999-12-31"))>0)return false;
        JSONArray leave=s.optJSONArray("leave");
        if(leave!=null)for(int i=0;i<leave.length();i++){
            JSONObject l=leave.getJSONObject(i);
            if(day.compareTo(l.getString("from"))>=0&&day.compareTo(l.getString("until"))<=0&&has(l.optJSONArray("ids"),id))return false;
        }
        JSONObject plan=s.optJSONObject("plans");
        if(plan!=null&&plan.has(day)&&!has(plan.getJSONObject(day).optJSONArray("ids"),id))return false;
        JSONObject moves=s.optJSONObject("moves");
        if(moves!=null&&moves.has(day)&&moves.getJSONObject(day).has(id))return moves.getJSONObject(day).getBoolean(id);
        if(day.compareTo(h.optString("activeFrom"))<0)return false;
        JSONArray pauses=h.optJSONArray("pauses");
        if(pauses!=null)for(int i=0;i<pauses.length();i++){
            JSONObject l=pauses.getJSONObject(i);
            if(day.compareTo(l.getString("from"))>=0&&day.compareTo(l.getString("until"))<0)return false;
        }
        String origin=h.optString("activeFrom",s.optString("started",day));
        h=version(h,d);
        if(!h.optString("ends").isEmpty()&&day.compareTo(h.optString("ends"))>0)return false;
        int week=d.getDayOfWeek().getValue()%7;
        String start=h.optString("intervalStart",origin);
        switch(h.optString("days")){
            case "weekdays":return week>0&&week<6;
            case "weekends":return week==0||week==6;
            case "custom":return has(h.optJSONArray("weekdays"),week);
            case "monthly":return LocalDate.parse(start).getDayOfMonth()==d.getDayOfMonth();
            case "once":return day.equals(start);
            case "interval":long n=ChronoUnit.DAYS.between(LocalDate.parse(start),d);return n>=0&&n%Math.max(1,h.optInt("interval",2))==0;
            default:return true;
        }
    }
    static boolean quietAt(JSONObject data,long timestamp){
        JSONObject quiet=data.optJSONObject("quietHours");
        if(quiet==null)return false;
        String start=quiet.optString("start"),end=quiet.optString("end");
        if(start.isEmpty()||end.isEmpty()||start.equals(end))return false;
        LocalTime time=Instant.ofEpochMilli(timestamp).atZone(ZoneId.systemDefault()).toLocalTime();
        LocalTime from=LocalTime.parse(start),to=LocalTime.parse(end);
        return from.isBefore(to)?!time.isBefore(from)&&time.isBefore(to):!time.isBefore(from)||time.isBefore(to);
    }
    static long mute(JSONObject data,String key){
        JSONObject muted=data.optJSONObject("muted");
        if(muted==null)return 0;
        String id=key.substring(11).split("~",2)[0];
        return Math.max(muted.optLong("*"),muted.optLong(id));
    }
    static void extend(JSONObject data,JSONObject s,LocalDate today)throws Exception{
        JSONObject alarms=data.getJSONObject("alarms"),times=s.optJSONObject("reminders");
        if(times==null)return;
        long now=System.currentTimeMillis();
        JSONArray keys=alarms.names();
        if(keys!=null)for(int k=0;k<keys.length();k++){String key=keys.getString(k);
            if(key.substring(0,10).compareTo(today.toString())<0)alarms.remove(key);
        }
        JSONArray habits=s.getJSONArray("habits");
        for(int i=0;i<habits.length();i++){
            JSONObject h=habits.getJSONObject(i);
            String id=h.getString("id");
            JSONObject r=times.optJSONObject(id);
            if(r==null)continue;
            for(int j=0;j<=31;j++){
                LocalDate day=today.plusDays(j);
                if(!scheduled(s,h,day)||met(data,s,h,day))continue;
                JSONObject v=version(h,day),bySlot=r.optJSONObject("bySlot");
                JSONObject checks=s.optJSONObject("checks");
                JSONObject values=checks==null?null:checks.optJSONObject(day.toString());
                double done=values==null?0:values.optBoolean(id)?1:values.optDouble(id,0);
                if(done>=v.optDouble("target",1))continue;
                JSONObject marks=s.optJSONObject("slotChecks");
                JSONObject byDay=marks==null?null:marks.optJSONObject(day.toString());
                JSONArray marked=byDay==null?null:byDay.optJSONArray(id);
                String name=v.optString("name",h.getString("name"));
                String key=day+"-"+id;
                if(bySlot!=null&&"slots".equals(v.optString("goalType"))){
                    JSONArray slots=v.getJSONArray("slots");
                    for(int n=0;n<slots.length();n++){
                        String slot=slots.getString(n);
                        if(marked==null?n<done:has(marked,slot))continue;
                        schedule(data,day,key+"~"+slot,name+" · "+slot,bySlot.optJSONObject(slot),now);
                    }
                }else{
                    schedule(data,day,key,name,r,now);
                    if(alarms.has(key)&&!"check".equals(v.optString("goalType","check"))&&!"slots".equals(v.optString("goalType")))alarms.getJSONObject(key).put("counter",true);
                }
            }
        }
        data.put("extended",today.toString());
    }
    private static void schedule(JSONObject data,LocalDate day,String key,String name,JSONObject plan,long now)throws Exception{
        JSONObject alarms=data.getJSONObject("alarms");
        if(plan==null||alarms.has(key))return;
        String clock=plan.optString(day.getDayOfWeek().getValue()>5?"weekend":"week");
        if(clock.isEmpty()||clock.compareTo(plan.optString("start"))<0||clock.compareTo(plan.optString("end"))>0)return;
        LocalTime time=LocalTime.parse(clock);
        LocalDate actual=day.plusDays(time.getHour()<data.optInt("rollover")?1:0);
        long at=actual.atTime(time).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli();
        long until=actual.atTime(LocalTime.parse(plan.getString("end"))).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()+59000;
        long boundary=day.plusDays(1).atTime(data.optInt("rollover"),0).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli();
        until=Math.min(until,boundary-1);
        if(at>now&&at>mute(data,key)&&at<=until&&!quietAt(data,at))alarms.put(key,new JSONObject().put("at",at).put("until",until).put("name",name));
    }
}

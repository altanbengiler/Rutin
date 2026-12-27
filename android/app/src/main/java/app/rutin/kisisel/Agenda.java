package app.rutin.kisisel;

import android.app.*;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;
import android.net.Uri;
import org.json.*;
import java.util.*;
import java.text.SimpleDateFormat;

public final class Agenda extends AppWidgetProvider {
    static final String FIRE="app.rutin.kisisel.FIRE", LATER="app.rutin.kisisel.LATER";
    private static SharedPreferences prefs(Context c){return c.getSharedPreferences("agenda",0);}
    private static String readPlan(Context c)throws Exception{
        String raw=prefs(c).getString("plan","{}");
        return raw.startsWith("v1:")?new Vault().unlock("agenda",raw.substring(3)):raw;
    }
    private static void savePlan(Context c,String json){
        try{prefs(c).edit().putString("plan","v1:"+new Vault().lock("agenda",json)).apply();}
        catch(Exception e){prefs(c).edit().remove("plan").apply();}
    }
    static synchronized String history(Context c){
        try{
            String value=prefs(c).getString("events","");
            return value.isEmpty()?"[]":new Vault().unlock("alarm-events",value);
        }catch(Exception e){return "[]";}
    }
    static synchronized void clearHistory(Context c){
        prefs(c).edit().remove("events").apply();
    }
    private static void record(Context c,String key,String status,long planned){
        try{
            JSONArray events=new JSONArray(history(c));
            long now=System.currentTimeMillis();
            events.put(new JSONObject().put("key",key).put("at",now).put("planned",planned).put("status",status));
            while(events.length()>100)events.remove(0);
            prefs(c).edit().putString("events",new Vault().lock("alarm-events",events.toString())).apply();
        }catch(Exception ignored){}
    }
    static String today(JSONObject data){
        Calendar date=Calendar.getInstance();
        if(date.get(Calendar.HOUR_OF_DAY)<data.optInt("rollover",0))date.add(Calendar.DAY_OF_MONTH,-1);
        return new SimpleDateFormat("yyyy-MM-dd",Locale.US).format(date.getTime());
    }
    static synchronized void renew(Context c,LocalStore store){
        try{
            JSONObject data=new JSONObject(readPlan(c));
            String day=today(data);
            if(!day.equals(data.optString("extended"))&&data.has("alarms")){
                Recurring.extend(data,new JSONObject(store.read()),java.time.LocalDate.parse(day));
                savePlan(c,data.toString());
            }
            refresh(c);
        }catch(Exception ignored){}
    }
    static synchronized void update(Context c,String json){
        try{
            JSONObject oldPlan=new JSONObject(readPlan(c));
            JSONObject previous=oldPlan.optJSONObject("alarms");
            JSONArray saved=oldPlan.optJSONArray("pending");
            JSONObject next=new JSONObject(json), alarms=next.getJSONObject("alarms");
            if(saved!=null)for(int i=0;i<saved.length();i++){
                String key=saved.getString(i);
                if(!next.getJSONArray("pending").toString().contains(JSONObject.quote(key)))c.getSystemService(NotificationManager.class).cancel(key,1);
            }
            if(previous!=null){
                Iterator<String> keys=previous.keys();
                while(keys.hasNext()){
                    String key=keys.next();
                    JSONObject old=previous.getJSONObject(key);
                    if(old.optBoolean("snooze")&&old.getLong("at")>Math.max(System.currentTimeMillis(),Recurring.mute(next,key))&&!Recurring.quietAt(next,old.getLong("at"))&&next.optJSONArray("pending")!=null&&next.optJSONArray("pending").toString().contains(JSONObject.quote(key)))alarms.put(key,old);
                    else if(!alarms.has(key))c.getSystemService(NotificationManager.class).cancel(key,1);
                }
            }
            json=next.toString();
        }catch(Exception ignored){}
        cleanGroups(c);
        savePlan(c,json);
        refresh(c);
    }
    static PendingIntent alarm(Context c,String action,String key){
        Intent i=new Intent(c,Agenda.class).setAction(action).setData(Uri.fromParts("rutin",key,null));
        return PendingIntent.getBroadcast(c,0,i,PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
    }
    static PendingIntent launch(Context c,String key){
        Intent i=new Intent(c,MainActivity.class).setData(Uri.fromParts("rutin",key,null))
            .addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c,0,i,PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
    }
    static PendingIntent complete(Context c,String key){
        Intent i=new Intent(c,MainActivity.class).setAction("app.rutin.kisisel.COMPLETE")
            .setData(Uri.fromParts("rutin",key,null)).addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c,0,i,PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
    }
    static synchronized String snoozed(Context c){
        JSONObject result=new JSONObject();
        try{
            JSONObject alarms=new JSONObject(readPlan(c)).getJSONObject("alarms");
            Iterator<String> keys=alarms.keys();
            while(keys.hasNext()){
                String key=keys.next();
                JSONObject item=alarms.getJSONObject(key);
                if(item.optBoolean("snooze")&&item.optLong("at")>System.currentTimeMillis())
                    result.put(key,item.getLong("at"));
            }
        }catch(Exception ignored){return "{}";}
        return result.toString();
    }
    static boolean exactAllowed(Context c){
        return android.os.Build.VERSION.SDK_INT<31||c.getSystemService(AlarmManager.class).canScheduleExactAlarms();
    }
    static synchronized void refresh(Context c){
        try{
            JSONObject data=new JSONObject(readPlan(c));
            AppWidgetManager manager=AppWidgetManager.getInstance(c);
            RemoteViews view=new RemoteViews("android",android.R.layout.simple_list_item_2);
            view.setTextViewText(android.R.id.text1,"Rutin · "+data.optString(today(data),"Bugünü aç"));
            JSONObject next=data.optJSONObject("next");
            JSONObject item=next==null?null:next.optJSONObject(today(data));
            boolean locked=c.getSharedPreferences("lock",0).getBoolean("enabled",false);
            if(locked||data.optBoolean("quiet"))item=null;
            if(locked)view.setTextViewText(android.R.id.text1,"Rutin");
            view.setTextViewText(android.R.id.text2,item==null||locked?"Günlük listeye git":"✓ İşaretle · "+item.getString("name"));
            view.setOnClickPendingIntent(android.R.id.text1,launch(c,"today"));
            view.setOnClickPendingIntent(android.R.id.text2,item==null||locked?launch(c,"today"):complete(c,today(data)+"-"+item.getString("id")));
            manager.updateAppWidget(new ComponentName(c,Agenda.class),view);
            JSONObject items=data.optJSONObject("alarms");
            if(items==null)return;
            long now=System.currentTimeMillis(),earliest=Long.MAX_VALUE;
            String selected="";
            Iterator<String> keys=items.keys();
            while(keys.hasNext()){
                String k=keys.next();long t=items.getJSONObject(k).getLong("at");
                if(t>0&&t<earliest){earliest=Math.max(now+1000,t);selected=k;}
            }
            AlarmManager am=c.getSystemService(AlarmManager.class);
            PendingIntent nextAlarm=alarm(c,FIRE,"next");
            if(selected.isEmpty()){
                am.cancel(nextAlarm);
                return;
            }
            if(exactAllowed(c)){
                try{
                    am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,earliest,nextAlarm);
                    return;
                }catch(SecurityException revoked){
                    // Access may change between the permission check and scheduling.
                }
            }
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,earliest,nextAlarm);
        }catch(Exception ignored){}
    }
    @Override public void onReceive(Context c,Intent intent){
        synchronized(Agenda.class){
            receive(c,intent);
        }
    }
    private void receive(Context c,Intent intent){
        String action=intent.getAction();
        if(Intent.ACTION_TIMEZONE_CHANGED.equals(action)||Intent.ACTION_TIME_CHANGED.equals(action)){
            try(LocalStore store=new LocalStore(c)){
                JSONObject plan=new JSONObject(readPlan(c));
                JSONObject state=new JSONObject(store.read());
                JSONObject items=plan.getJSONObject("alarms");
                JSONArray keys=items.names();
                if(keys!=null)for(int i=0;i<keys.length();i++){
                    String key=keys.getString(i);
                    JSONObject item=items.getJSONObject(key);
                    if(!item.optBoolean("snooze")&&item.optLong("at")>0)items.remove(key);
                }
                Recurring.extend(plan,state,java.time.LocalDate.parse(today(plan)));
                savePlan(c,plan.toString());
                record(c,"","Yerel saate göre yeniden planlandı",0);
            }catch(Exception e){record(c,"","Saat değişti · uygulamayı açıp planı yenile",0);}
        }else if(FIRE.equals(action)||LATER.equals(action)){
            try{
                JSONObject data=new JSONObject(readPlan(c));
                JSONObject items=data.getJSONObject("alarms");
                long now=System.currentTimeMillis();
                Map<Long,Integer> counts=new HashMap<>();
                for(Iterator<String> it=items.keys();it.hasNext();){
                    String k=it.next();
                    JSONObject entry=items.getJSONObject(k);
                    if(due(data,k,entry,now))counts.merge(entry.getLong("at")/60000,1,Integer::sum);
                }
                Iterator<String> keys=items.keys();
                while(keys.hasNext()){
                    String key=keys.next();
                    JSONObject item=items.getJSONObject(key);
                    if(LATER.equals(action)){
                        if(!key.equals(intent.getData().getSchemeSpecificPart()))continue;
                        int delay=intent.getIntExtra("delay",10);
                        if(now+delay*60000L>item.optLong("until",Long.MAX_VALUE)||Recurring.quietAt(data,now+delay*60000L))continue;
                        record(c,key,delay+" dk ertelendi",now+delay*60000L);
                        item.put("at",now+delay*60000L);item.put("snooze",true);
                        c.getSystemService(NotificationManager.class).cancel(key,1);
                    }else if(item.getLong("at")>0&&item.getLong("at")<=now){
                        long at=item.getLong("at");
                        String status="Teslim süresi geçti";
                        if(due(data,key,item,now)){
                            try{
                                status=notifyOne(c,key,item,data.optBoolean("quiet"),counts.get(at/60000),data.optJSONArray("snoozeMinutes"));
                            }catch(Exception e){status="Bildirim gönderilemedi";}
                        }
                        record(c,key,status,at);
                        item.put("at",0);
                    }
                }
                cleanGroups(c);
                savePlan(c,data.toString());
            }catch(Exception ignored){}
        }else super.onReceive(c,intent);
        refresh(c);
    }
    private static boolean due(JSONObject data,String key,JSONObject item,long now){
        long at=item.optLong("at");
        return at>0&&at<=now&&at>now-3600000&&now<=item.optLong("until",Long.MAX_VALUE)&&key.startsWith(today(data))&&!Recurring.quietAt(data,now);
    }
    private static void cleanGroups(Context c){
        NotificationManager nm=c.getSystemService(NotificationManager.class);
        Set<String> summaries=new HashSet<>(),children=new HashSet<>();
        for(android.service.notification.StatusBarNotification active:nm.getActiveNotifications()){
            Notification n=active.getNotification();
            String group=n.getGroup();
            if(group==null||!group.startsWith("rutin-group-"))continue;
            if((n.flags&Notification.FLAG_GROUP_SUMMARY)!=0)summaries.add(group);
            else children.add(group);
        }
        summaries.removeAll(children);
        for(String group:summaries)nm.cancel(group,2);
    }
    static String notifyOne(Context c,String key,JSONObject item,boolean quiet,int count,JSONArray snoozeMinutes)throws Exception{
        NotificationManager nm=c.getSystemService(NotificationManager.class);
        nm.createNotificationChannel(new NotificationChannel("daily","Rutin hatırlatmaları",NotificationManager.IMPORTANCE_DEFAULT));
        if(!nm.areNotificationsEnabled()||nm.getNotificationChannel("daily").getImportance()==NotificationManager.IMPORTANCE_NONE)return "Bildirim izni veya kanal kapalı";
        Notification.Builder b=new Notification.Builder(c,"daily").setSmallIcon(android.R.drawable.ic_popup_reminder)
            .setContentTitle("Rutin").setContentText(quiet||c.getSharedPreferences("lock",0).getBoolean("enabled",false)?"Bir rutinin var":item.getString("name")).setVisibility(Notification.VISIBILITY_PRIVATE)
            .setAutoCancel(true).setContentIntent(launch(c,key));
        if(count>1){
            String group="rutin-group-"+item.getLong("at")/60000;
            b.setGroup(group).setGroupAlertBehavior(Notification.GROUP_ALERT_SUMMARY);
            Notification summary=new Notification.Builder(c,"daily").setSmallIcon(android.R.drawable.ic_popup_reminder)
                .setContentTitle("Rutin").setContentText("Aynı saatte birden fazla hatırlatma")
                .setGroup(group).setGroupSummary(true).setOnlyAlertOnce(true).setAutoCancel(true)
                .setContentIntent(launch(c,group)).build();
            nm.notify(group,2,summary);
        }
        b.addAction(new Notification.Action.Builder(null,item.optBoolean("counter")?"Miktar gir":"Tamamla",complete(c,key)).build());
        for(int i=0;i<2;i++){
            int delay=snoozeMinutes==null?(i==0?5:30):snoozeMinutes.optInt(i,i==0?5:30);
            if(delay!=5&&delay!=15&&delay!=30&&delay!=60)continue;
            if(System.currentTimeMillis()+delay*60000L>item.optLong("until",Long.MAX_VALUE))continue;
            Intent later=new Intent(c,Agenda.class).setAction(LATER).setData(Uri.fromParts("rutin",key,null)).putExtra("delay",delay);
            b.addAction(new Notification.Action.Builder(null,delay+" dk",PendingIntent.getBroadcast(c,delay,later,PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT)).build());
        }
        nm.notify(key,1,b.build());
        return "Android’e iletildi";
    }
}

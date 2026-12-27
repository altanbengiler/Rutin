function versionFor(h,k){
 let v=baseVersion(h,k)
 const rule=v.dayRules?.[parseDay(k).getDay()]
 if(rule)v=Array.isArray(rule)?{...v,slots:rule,target:rule.length}:{...v,target:rule}
 const trial=h.trials?.find(t=>k>=t.start&&k<dateAfter(t.start,14))
 return trial?{...v,time:k<dateAfter(trial.start,7)?trial.old:trial.next}:v
}
function baseVersion(h,k){
 let latest
 for(const v of h.versions||[])if(v.from<=k&&(!latest||latest.from<=v.from))latest=v
 return latest||h
}
function activeToday(h,d){
 const k=dayKey(d)
 if(amount(h,k))return true
 if(state.leave?.some(x=>k>=x.from&&k<=x.until&&x.ids.includes(h.id)))return false
 if(h.activeTo&&k>h.activeTo)return false
 const move=state.moves?.[k]?.[h.id]
 if(move===false)return false
 const plan=state.plans?.[k]
 return (!plan||plan.ids.includes(h.id))&&(move===true||baseActive(h,d))
}
function baseActive(h,d){
 const k=dayKey(d),n=d.getDay()
 if((h.activeFrom&&k<h.activeFrom)||(h.activeTo&&k>h.activeTo))return false
 if(Array.isArray(h.pauses)&&h.pauses.some(p=>k>=p?.from&&k<p?.until))return false
 const v=versionFor(h,k)
 if(v.ends&&k>v.ends&&!amount(h,k))return false
 if(v.days==='monthly')return d.getDate()===parseDay(v.intervalStart||h.activeFrom||state.started).getDate()
 if(v.days==='once')return k===(v.intervalStart||h.activeFrom)
 if(v.days==='interval'){
  const [y,m,day]=(v.intervalStart||h.activeFrom||k).split('-').map(Number)
  const elapsed=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(y,m-1,day))/86400000)
  return elapsed>=0&&elapsed%(v.interval||2)===0
 }
 return v.days==='weekdays'?n>0&&n<6:v.days==='weekends'?n===0||n===6:v.days==='custom'?v.weekdays?.includes(n):true
}
function amount(h,k=selectedDay){
 const value=state.checks[k]?.[h.id]
 return value===true?1:typeof value==='number'&&Number.isFinite(value)&&value>0?value:0
}
function checked(h,k=selectedDay){return amount(h,k)>=(versionFor(h,k).target||1)}
function weekGoal(h,k){
 const v=versionFor(h,k),d=parseDay(k),first=offset(d,-order.indexOf(d.getDay()))
 const days=Array.from({length:7},(_,i)=>{
  const date=offset(first,i),key=dayKey(date),plan=versionFor(h,key)
  const eligible=key>=state.started&&plan.days==='flex'&&plan.weekly===v.weekly&&activeToday(h,date)
  return {date,key,eligible,hit:eligible&&checked(h,key)}
 })
 const done=days.filter(x=>x.hit).length
 return {days,done,goal:v.weekly,complete:done>=v.weekly}
}
function weeklyBlock(day,selection){
 const box=$('#weeklyList');box.replaceChildren()
 const list=day.flex.filter(h=>(!selection||versionFor(h,day.k).category===selection)&&(filter==='all'||!weekGoal(h,day.k).complete))
 if(!list.length)return
 box.append(node('h3','','Bu hafta · serbest günler'))
 for(const h of list){
  const card=node('div','group'),rail=node('div','weekRail'),w=weekGoal(h,day.k)
  card.append(habitRow(h,null))
  for(const x of w.days){
   const b=button('',longDate(x.date)+(x.hit?' tamamlandı':''),()=>goToDay(x.key))
   b.disabled=x.key>todayKey()||!x.eligible
   b.classList.toggle('hit',x.hit);b.classList.toggle('current',x.key===day.k)
   b.append(weekdays[x.date.getDay()],node('strong','',x.hit?'✓':String(x.date.getDate())))
   rail.append(b)
  }
  card.append(rail);box.append(card)
 }
}
function totals(h,k=selectedDay){
 const d=parseDay(k),start=offset(d,-order.indexOf(d.getDay()))
 let done=0
 for(let date=start;dayKey(date)<=k;date=offset(date,1)){
  if(activeToday(h,date)&&checked(h,dayKey(date)))done++
 }
 return done
}
function info(d){
 const k=dayKey(d),habits=[],flex=[]
 for(const h of state.habits)if(activeToday(h,d)){
  if(versionFor(h,k).days==='flex')flex.push(h);else habits.push(h)
 }
 const count=habits.filter(h=>checked(h,k)).length,total=habits.length
 return {d,k,habits,flex,count,total,rate:total?Math.round(count/total*100):0}
}
function streak(h){
 let result=0
 if(h.activeTo&&h.activeTo<todayKey())return 0
 for(let d=localDay(),limit=0;limit<36525&&dayKey(d)>=state.started;d=offset(d,-1),limit++){
  if(versionFor(h,dayKey(d)).days==='flex')break
  if(!activeToday(h,d))continue
  if(checked(h,dayKey(d)))result++
  else if(dayKey(d)!==todayKey())break
 }
 return result
}

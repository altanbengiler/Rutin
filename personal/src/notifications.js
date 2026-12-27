function buildAgenda(){
 const data={alarms:{},muted:state.muted||{},quietHours:state.quietHours||null,snoozeMinutes:state.snoozeMinutes||[5,30],rollover,pending:[],next:{},quiet:!!prefs.quiet,sunday:!!prefs.sunday}
 for(let i=0;i<31;i++){
  const d=offset(parseDay(today()),i),day=info(d)
  data[day.k]=day.total||!day.flex.length?day.count+' / '+day.total:'Hafta · '+day.flex.filter(h=>weekGoal(h,day.k).complete).length+' / '+day.flex.length
  const eligible=[...day.habits,...day.flex.filter(h=>!weekGoal(h,day.k).complete)]
  const next=eligible.find(h=>{
   const type=versionFor(h,day.k).goalType
   return !checked(h,day.k)&&(!type||type==='check')
  })
  if(next)data.next[day.k]={name:next.name,id:next.id}
  for(const h of eligible){
   const times=state.reminders?.[h.id]
   if(!times||checked(h,day.k))continue
   const v=versionFor(h,day.k)
   const slots=v.goalType==='slots'&&times.bySlot?v.slots:[null]
   const marked=slots[0]?selectedSlots(h,day.k):[]
   for(const slot of slots){
    if(marked.includes(slot))continue
    const plan=slot?times.bySlot[slot]:times
    if(!plan)continue
    const time=[0,6].includes(d.getDay())?plan.weekend:plan.week
    if(!time||time<plan.start||time>plan.end)continue
    const quiet=state.quietHours
    if(quiet&&(quiet.start<quiet.end?time>=quiet.start&&time<quiet.end:time>=quiet.start||time<quiet.end))continue
    const key=day.k+'-'+h.id+(slot?'~'+slot:'')

    const [hr,min]=time.split(':').map(Number)
    const actual=d.getDate()+(hr<rollover?1:0)
    const at=new Date(d.getFullYear(),d.getMonth(),actual,hr,min).getTime()
    const boundary=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,rollover).getTime()
    const until=Math.min(boundary-1,new Date(d.getFullYear(),d.getMonth(),actual,...plan.end.split(':').map(Number),59).getTime())
    if(at<=muteUntil(h.id)||at>until)continue
    if(!i)data.pending.push(key)
    if(at>Date.now())data.alarms[key]={at,counter:!!v.goalType&&!['check','slots'].includes(v.goalType),name:slot?v.name+' · '+slot:v.name,until}
   }
  }
 }
 return JSON.stringify(data)
}
function updateAgenda(){
 try{nativeStore?.updateAgenda?.(buildAgenda())}catch{toast('Hatırlatmalar güncellenemedi.')}
}

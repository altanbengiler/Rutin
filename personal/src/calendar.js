function dayButton(d,month=false){
 const {k,total,count,flex}=info(d),isPast=k<todayKey()
 const label=longDate(d)+(k>todayKey()?'':', '+total+' alışkanlıktan '+count+' tamamlandı')
 const b=button(month?'calendar-day':'day',label,()=>{
  if(month)closeSheet()
  goToDay(k)
  if(month)window.scrollTo(0,0)
 })
 b.textContent=''
 if(!month)b.append(node('small','',document.documentElement.lang.startsWith('tr')?weekdays[d.getDay()]:format(d,{weekday:'short'})))
 b.append(node('span','',d.getDate()))
 b.disabled=k>todayKey()
 b.dataset.date=k
 b.classList.toggle('has-record',!!(count||flex.some(h=>amount(h,k))||state.daily[k]?.note||state.daily[k]?.mood))
 b.classList.toggle('complete',!!total&&count===total)
 b.classList.toggle('current',!isPast&&!b.disabled)
 b.classList.toggle('selected',k===selectedDay)
 pressed(b,k===selectedDay)
 return b
}
function renderCalendar(){
 const start=calendarCursor,y=start.getFullYear(),m=start.getMonth()
 $('#monthTitle').textContent=format(start,{month:'long',year:'numeric'})
 $('#nextMonth').disabled=dayKey(new Date(y,m+1,1))>todayKey()
 const grid=$('#calendarGrid')
 grid.replaceChildren(...order.map(i=>node('div','weekday',weekdays[i])))
 for(let i=0;i<order.indexOf(start.getDay());i++)grid.append(node('div'))
 for(let i=1;i<=new Date(y,m+1,0).getDate();i++)grid.append(dayButton(new Date(y,m,i,12),true))
}
$('#openCalendar').onclick=$('#navCalendar').onclick=()=>{
 calendarCursor=parseDay(selectedDay);calendarCursor.setDate(1);renderCalendar();openSheet('#calendarOverlay')
}
$('#prevMonth').onclick=()=>{calendarCursor.setMonth(calendarCursor.getMonth()-1);renderCalendar()}
$('#nextMonth').onclick=()=>{calendarCursor.setMonth(calendarCursor.getMonth()+1);renderCalendar()}
$('#jumpToday').onclick=()=>{closeSheet();goToday()}
function updateProgress(day){
 if(!day.total&&day.flex.length){
  const count=day.flex.filter(h=>weekGoal(h,day.k).complete).length,total=day.flex.length
  $('.hero-label').textContent='Tamamlanan haftalık hedefler'
  day={...day,count,total,rate:Math.round(100*count/total)}
 }
 $('#finished').textContent=day.count;$('#total').textContent=day.total
 $('#pct').textContent=day.total?new Intl.NumberFormat(document.documentElement.lang,{style:'percent'}).format(day.rate/100):'—'
 const meter=$('.meter')
 meter.replaceChildren()
 if(day.total<=24){
  for(let i=0;i<Math.max(day.total,1);i++)meter.append(node('i',i<day.count?'filled':''))
 }else{
  const fill=node('i')
  fill.style.background='linear-gradient(to right,#ff9861 '+day.rate+'%,#ffffff4d '+day.rate+'%)'
  meter.append(fill)
 }
}

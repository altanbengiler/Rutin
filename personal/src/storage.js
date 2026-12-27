const object=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
function normalize(s){
 if(s?.snoozeMinutes&&(!Array.isArray(s.snoozeMinutes)||s.snoozeMinutes.length!==2||new Set(s.snoozeMinutes).size!==2||s.snoozeMinutes.some(n=>![5,15,30,60].includes(n))))throw Error()
 if(s?.quietHours&&(!object(s.quietHours)||[s.quietHours.start,s.quietHours.end].some(v=>typeof v!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(v))||s.quietHours.start===s.quietHours.end))throw Error()
 if(s?.muted&&(!object(s.muted)||Object.values(s.muted).some(t=>!Number.isFinite(t))))throw Error()
 if(!object(s)||!Array.isArray(s.habits)||!object(s.checks)||typeof(s.name??'')!=='string')throw Error()
 for(const x of Object.values(s.reminders||{})){
  if(!object(x)||x.bySlot&&!object(x.bySlot))throw Error()
  for(const plan of [x,...Object.values(x.bySlot||{})]){
   if(!object(plan)||[plan.week,plan.weekend,plan.start,plan.end].some(v=>typeof v!=='string'||v&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(v)))throw Error()
  }
 }
 for(const x of Object.values(s.supplements||{}))if(!object(x)||!validDate(x.from)||!Number.isFinite(x.count)||!Number.isFinite(x.initial))throw Error()
 for(const src of [s.photo,...Object.values(s.logs||{}).map(x=>x?.photo)])if(src&&(typeof src!=='string'||!src.startsWith('data:image/jpeg;base64,')))throw Error()
 for(const x of Object.values(s.logs||{}))if(x.ink&&(!Array.isArray(x.ink)||x.ink.some(l=>!Array.isArray(l?.points)||l.points.some(pt=>!Array.isArray(pt)||pt.length!==3||!pt.every(Number.isFinite)))))throw Error()
 if(s.purchases&&(!Array.isArray(s.purchases)||s.purchases.some(x=>!validDate(x?.date)||!Number.isFinite(x.cost))))throw Error()
 if(s.events&&(!Array.isArray(s.events)||s.events.some(e=>!validDate(e?.day)||!Number.isFinite(e.at))))throw Error()
 if(s.leave&&(!Array.isArray(s.leave)||s.leave.some(e=>!validDate(e?.from)||!validDate(e.until)||!Array.isArray(e.ids))))throw Error()
 for(const log of Object.values(s.logs||{}))if(!object(log)||log.training&&(!Array.isArray(log.training)||log.training.some(x=>!object(x))))throw Error()
 for(const section of ['plans','closed','templates','supplements','reminders','moves','outcomes','logs'])if(s[section]&&!object(s[section]))throw Error()
 for(const plan of Object.values(s.plans||{}))if(!Array.isArray(plan?.ids)||typeof plan.name!=='string')throw Error()
 for(const ids of Object.values(s.templates||{}))if(!Array.isArray(ids))throw Error()
 for(const [date,entries] of Object.entries(s.slotChecks||{})){
  if(!validDate(date)||!object(entries))throw Error()
  for(const slots of Object.values(entries))if(!validSlots(slots))throw Error()
 }
 if(s.myPresets){
  if(!Array.isArray(s.myPresets))throw Error()
  for(const entry of s.myPresets){
   if(typeof entry?.label!=='string'||!object(entry.plan))throw Error()
   normalize({habits:[{...entry.plan,id:'preset'}],checks:{}})
  }
 }
 const ids=new Set()
 for(const h of s.habits){
   if(!object(h)||typeof h.name!=='string'||typeof h.id!=='string'||ids.has(h.id)||h.id in Object.prototype)throw Error()
   if(h.trials&&(!Array.isArray(h.trials)||h.trials.some(t=>!validDate(t?.start)||!periods.includes(t.old)||!periods.includes(t.next))))throw Error()
  for(const v of [h,...(h.versions||[])]){
    if(v.dayRules)for(const rule of Object.values(v.dayRules)){
     if(v.goalType==='slots'?(!validSlots(rule)||!rule.length||rule.some(x=>!v.slots.includes(x))):(!Number.isInteger(rule)||rule<1||rule>99))throw Error()
    }
    if(repeats(v)&&(!Number.isInteger(v.target)||v.target<2||v.target>99))throw Error()
    if(v.goalType==='slots'&&(!validSlots(v.slots)||v.target!==v.slots.length))throw Error()
   }
  ids.add(h.id)
   if(h.versions&&(!Array.isArray(h.versions)||h.versions.some(v=>!object(v)||typeof v.from!=='string')))throw Error()
   if(h.pauses&&(!Array.isArray(h.pauses)||h.pauses.some(x=>!x||!validDate(x.from)||!validDate(x.until)||x.from>=x.until)))throw Error()
   for(const v of [h,...(h.versions||[])])if(((v.days==='custom'||v.weekdays)&&!Array.isArray(v.weekdays))||(v.days==='flex'&&(!Number.isInteger(v.weekly)||v.weekly<1||v.weekly>7)))throw Error()
 }
 if(s.focusHistory&&(!Array.isArray(s.focusHistory)||s.focusHistory.some(x=>!x||!Number.isFinite(x.at)||!Number.isFinite(x.minutes))))throw Error()
 s.daily??={}
 if(!object(s.daily)||[s.daily,s.checks].some(map=>Object.entries(map).some(([k,v])=>!validDate(k)||!object(v))))throw Error()
 for(const fields of Object.values(s.checks))if(Object.values(fields).some(x=>typeof x!=='boolean'&&(!Number.isFinite(x)||x<0)))throw Error()
 return s
}
function startOf(data){
 const dates=[...Object.keys(data.checks),...Object.keys(data.daily||{}),...data.habits.map(h=>h.activeFrom),todayKey()]
 return dates.filter(validDate).sort()[0]
}
function load(){
 const raw=savedRaw
 if(raw!==null){
  try{return normalize(JSON.parse(raw))}catch{$('#warning').textContent='Mevcut kayıt okunamadı. Bu sayfada kaydetme durduruldu. Profil’den geçerli bir yedeği geri yükleyebilirsin.';$('#warning').hidden=false;blocked=true}
 }
 return {habits:defaults.map(h=>({...h})),checks:{},daily:{},name:'',started:todayKey()}
}
let folder=null,queue=Promise.resolve(),sessionId="",lastCopy="",copyNote=""
let blocked=false,savedRaw=null
try{savedRaw=currentRaw()}catch{blocked=true;$('#warning').textContent='Depo açılamadı. Yeni kayıt durduruldu. Profil’den kopyaları kontrol et.';$('#warning').hidden=false}
let state=load(),selectedDay=todayKey(),filter='all',calendarCursor,rangeDays=7
let currentAccount=null,localChanged=false,adminAuthenticated=false,serverQueue=Promise.resolve()
if(!validDate(state.started))state.started=startOf(state)
let committed=structuredClone(state)
function failed(message){
 diagnostics.write++
 state=structuredClone(committed)
 $('#warning').textContent=message
 $('#warning').hidden=false
 toast(message)
 queueMicrotask(()=>{render();if($('#profileOverlay').classList.contains('open'))renderProfile()})
 return false
}
function save(recover=false){
 if(blocked)return failed('Kayıt durduruldu. Profil’den yerel kopyaları kontrol et.')
 let raw
 try{
  raw=JSON.stringify(state)
  if(nativeStore){
   if(!(recover?nativeStore.recover(raw):nativeStore.commit(savedRaw||'',raw)))throw Error()
  }else{
   if(currentRaw()!==savedRaw)return failed('Başka bir sekmede değişiklik var. Son işlem uygulanmadı. Yenile.')
   try{localStorage.setItem(key,raw)}catch{
    const old=snapshotKeys()
    if(old.length<2)throw Error()
    localStorage.removeItem(old.at(-1))
    localStorage.setItem(key,raw)
   }
   if(currentRaw()!==raw)throw Error()
  }
 }catch{return failed('Kayıt doğrulanamadı. Yer açıp sayfayı yenile ve son işlemi kontrol et.')}
 savedRaw=raw
 committed=structuredClone(state)
 $('#warning').hidden=true
 try{
  updateAgenda()
  if(folder)writeCopy(raw)
  else copyNote=''
  copyStatus()
  const at=Date.now()
  localStorage.setItem(key+'-last',String(at))
  if(nativeStore)return true
  const marker=key+'-snapshot-'+todayKey()
  localStorage.setItem(marker, JSON.stringify({at,data:state}))
  for(const id of snapshotKeys().slice(5))localStorage.removeItem(id)
 }catch{ $('#backupHint').textContent='Ek kopya oluşturulamadı. Yedeği dosya olarak indir.' }
 return true
}
function snapshotKeys(){
 return Object.keys(localStorage).filter(k=>k.startsWith(key+'-snapshot-')).sort().reverse()
}
function persist(){
 if(selectedDay<state.started&&Object.values(state.checks[selectedDay]||{}).some(Boolean))state.started=selectedDay
 return save()
}
let undoRecord
function offerUndo(before,message){
 undoRecord={before,after:savedRaw}
 toast(message,()=>{
  if(!undoRecord||undoRecord.after!==savedRaw)return toast('Sonraki değişiklikler nedeniyle geri alma sona erdi.')
  const current=state
  state=undoRecord.before
  if(save()){undoRecord=null;render();renderProfile();toast('İşlem geri alındı.')}
  else state=current
 })
}
window.addEventListener('storage',e=>{
 if(nativeStore||e.key!==key||e.newValue===savedRaw)return
 if(e.newValue&&JSON.stringify(state)===savedRaw){
  try{state=normalize(JSON.parse(e.newValue));savedRaw=e.newValue;committed=structuredClone(state);render();return}catch{}
 }
 $('#warning').textContent='Kayıtlar başka bir sekmede değişti. Devam etmeden önce sayfayı yenile.'
 $('#warning').hidden=false
})

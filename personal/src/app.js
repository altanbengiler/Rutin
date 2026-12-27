'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const paths={
 lock:'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2Zm1 0V7a5 5 0 0 1 10 0v3m-5 4v3',
 home:'M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2Z',
 calendar:'M7 2v4m10-4v4M3 10h18M6 4h12q3 0 3 3v11q0 3-3 3H6q-3 0-3-3V7q0-3 3-3M8 14h.2M12 14h.2M8 17.5h.2',
 chart:'M4 20v-7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7ZM10 20V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v15ZM16 20V9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v11Z',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21c0-8.5 16-8.5 16 0',
 back:'m15 6-6 6 6 6',forward:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',plus:'M4 12h16M12 4v16',x:'M6 6l12 12M18 6 6 18',check:'m4 12 5 5L20 6',
 more:'M5 12h.2M12 12h.2M19 12h.2',
 export:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
 import:'M12 15V3M7 8l5-5 5 5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.6 4.6l1.8 1.8m11.2 11.2 1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8',
 rise:'M2 17h20M6 21h12M6 17a6 6 0 0 1 12 0M12 4v3M4 9l2 2m12 0 2-2M2 13h1m18 0h1',
 moon:'M20.7 14.6A9.2 9.2 0 0 1 9.4 3.3 9.2 9.2 0 1 0 20.7 14.6Z',
 sparkle:'M10 3c0 6-2 9-8 10 6 1 8 3 8 9 1-6 3-8 9-9-6-1-8-4-9-10ZM19 2v6m-3-3h6',
 brush:'M3 19 17 5l2 2L5 21a1.4 1.4 0 0 1-2-2ZM16 6l-3-3m1 5-3-3m1 5L9 7m1 5-3-3m10-4 2-2 2 2-2 2',
 tooth:'M12 5C8 2 3 3 3.5 9c.2 2.4 1.7 3.2 2 6.2C6 19 7 21 8.5 21c2 0 1.1-7.5 3.5-7.5s1.5 7.5 3.5 7.5c1.5 0 2.5-2 3-5.8.3-3 1.8-3.8 2-6.2C21 3 16 2 12 5Zm0 0 2 1',
 fish:'M7 12c4-7 11-7 15 0-4 7-11 7-15 0Zm0 0L2 7v10Zm10-1h.1M15 7q-3 5 0 10',
 drop:'M12 2C9 7 5 10 5 14a7 7 0 0 0 14 0c0-4-4-7-7-12Zm-3.5 12q0 2 2 3',
 gym:'m6 4 4 4-2 2-4-4Zm10 10 4 4-2 2-4-4ZM9 9l6 6M2 7l5-5M17 22l5-5M4 11l7-7m2 16 7-7',
 cup:'M4 3h16l-2 18H6ZM5 10c6-3 8 3 14 0',
 sleep:'M3 5v15m18 0v-7q0-3-3-3h-6v6M3 16h18M9 10a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm5-7h4l-4 4h4',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14',
 leaf:'M20 3C14 7 4 3 4 13c0 8 11 8 14 2 2-4 2-9 2-12ZM3 21l11-11',
 walk:'M16 4a1.6 1.6 0 1 1-3.2 0A1.6 1.6 0 0 1 16 4ZM6 13l1-4 5-2 4 5h4M12 7l-2 7 5 3v5m-5-8-2 5-4 2',
 food:'M2 12h20a10 10 0 0 1-20 0Zm4-1Q1 3 10 8q-2-8 6-3m-3 6q1-5 8-4l-3 5M8 21h8',
 pill:'M4.4 12.6 12.6 4.4a5 5 0 0 1 7 7l-8.2 8.2a5 5 0 0 1-7-7Zm4.1-4.1 7 7',
 bottle:'M8 8h8q2 0 2 2v11H6V10q0-2 2-2Zm4 0V3M8 3h9l2 2M6 13h8v4H6',
 note:'M15 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-9M9 15l1-4L19 2l3 3-9 9Z',
 target:'M21 12a9 9 0 1 1-9-9m4 9a4 4 0 1 1-4-4m0 4 8-8m-3 3V4l3-3v3h3l-3 3Z',
 broom:'m19 2-8 10m-3-2 6 5-5 7-7-6Zm-3 9 3-3',
 mind:'M12 5C9 1 5 3 5 7c-4 1-4 8 0 9-1 5 5 7 7 3 2 4 8 2 7-3 4-1 4-8 0-9 0-4-4-6-7-2Zm0 0v14M5 7l2 2m12-2-2 2m-12 7 3-2m11 2-3-2',
 music:'M9 18V5l12-2v13M9 18a3.5 2.5 0 1 1-7 0 3.5 2.5 0 1 1 7 0Zm12-2a3.5 2.5 0 1 1-7 0 3.5 2.5 0 1 1 7 0Z',
 bell:'M5 10a7 7 0 0 1 14 0v3l2 4H3l2-4Zm5 10q2 3 4 0',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l3 2',
 heart:'M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5Z',
 coffee:'M3 9h14v5a7 7 0 0 1-7 7 7 7 0 0 1-7-7Zm14 1h2a3 3 0 0 1 0 6h-2M6 3v2m4-3v3m4-2v2'
}
function svg(d,weight=1.75){
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+weight+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
}
const icon=id=>svg(paths[id],id==='more'?3:1.75)
$$('[data-icon]').forEach(node=>node.outerHTML=icon(node.dataset.icon))
const symbols=[
 ['🪥','brush','blue','Diş bakımı'],['☀️','sun','warm','Güneş'],['🐟','fish','teal','Balık'],['💧','drop','blue','Damla'],
 ['🏋️','gym','purple','Spor'],['🌙','moon','purple','Ay'],['🦷','tooth','blue','Diş'],['🚰','cup','blue','Su'],
 ['😴','sleep','purple','Uyku'],['📖','book','warm','Kitap'],['🧘','leaf','teal','Dinlenme'],['🚶','walk','teal','Yürüyüş'],
 ['🥗','food','teal','Yemek'],['💊','pill','pink','Kapsül'],['🧴','bottle','purple','Bakım'],['📝','note','warm','Not'],
 ['🎯','target','pink','Hedef'],['🧹','broom','warm','Temizlik'],['🧠','mind','pink','Zihin'],['✨','sparkle','warm','Yıldız'],
 ['🎵','music','purple','Müzik'],['⏱️','clock','blue','Zaman'],['❤️','heart','pink','Kalp'],['☕','coffee','warm','Kahve']
]
const periods=['Sabah','Gün içinde','Akşam','Esnek']
const periodIcons=['rise','sun','moon','clock'],periodColors=['warm','warm','purple','teal']
const weekdays=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'],order=[1,2,3,4,5,6,0]
const moods=['Zor','Biraz zor','Normal','İyi','Çok iyi']
function face(i){
 const mouth=['M8 17q4-5 8 0','M8 16q4-3 8 0','M8 15h8','M8 14q4 5 8 0','M7 14h10q-5 8-10 0'][i]
 return svg('M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8.5 9v1m7-1v1'+mouth,1.65)
}
const symbolFor=emoji=>symbols.find(s=>s[0]===emoji)||symbols[19]
function tint(el,color){el.style.setProperty('--tint','var(--'+color+')')}
function node(tag,cls='',text){
 const el=document.createElement(tag);el.className=cls
 if(text!=null)el.textContent=text
 return el
}
function button(cls,label,handler,markup){
 const el=node('button',cls);el.type='button';el.setAttribute('aria-label',label);el.onclick=handler
 if(markup)el.innerHTML=markup;else el.textContent=label
 return el
}
function badge(emoji){
 const [,id,color]=symbolFor(emoji),el=node('span','hicon')
 tint(el,color);el.innerHTML=icon(id);return el
}
function pressed(el,value){el.setAttribute('aria-pressed',String(!!value))}
function toast(message,undo){
 clearTimeout(toast.timer)
 $('#toast').textContent=message
 if(undo)$('#toast').append(button('undo','Geri al',undo))
 $('#toast').classList.add('show')
 toast.timer=setTimeout(()=>$('#toast').classList.remove('show'),undo?5500:2400)
}
const slotNames=['Sabah','Öğle','İkindi','Akşam','Gece']
const brushing={goalType:'slots',slots:['Sabah','Akşam'],target:2,unit:'kez',time:'Gün içinde'}
const repeats=v=>v.goalType==='slots'||v.goalType==='counter'
const defaults=[
    {id:'brush-am',name:'Dişleri fırçala',emoji:'🪥',days:'everyday',...brushing},
    {id:'vit-d',name:'D vitamini',emoji:'☀️',time:'Sabah',days:'everyday'},
    {id:'omega',name:'Omega 3',emoji:'🐟',time:'Sabah',days:'everyday'},
    {id:'creatine',name:'Kreatin',emoji:'💧',time:'Gün içinde',days:'everyday'},
    {id:'gym',name:'Spor / hareket',emoji:'🏋️',time:'Gün içinde',days:'everyday'},
    {id:'magnesium',name:'Magnezyum',emoji:'🌙',time:'Akşam',days:'everyday'},
    {id:'water',name:'Yeterince su iç',emoji:'🚰',time:'Gün içinde',days:'everyday'},
    {id:'sleep',name:'Zamanında yat',emoji:'😴',time:'Akşam',days:'everyday'}
  ];
  
const key='rutin-personal-v1'
const nativeStore=window.RutinAndroid?.readState?window.RutinAndroid:null
function legacyValue(id){
 const raw=localStorage.getItem(id)
 if(!nativeStore||!raw?.startsWith('vault:'))return raw
 const text=nativeStore.unwrapLegacy(id,raw.slice(6))
 if(!text)throw Error()
 return text
}
function protectLegacy(){
 if(!nativeStore?.wrapLegacy||blocked||!savedRaw)return
 try{
  for(const id of [key,...snapshotKeys(),key+'-before-restore']){
   const raw=localStorage.getItem(id)
   if(!raw||raw.startsWith('vault:'))continue
   const cipher=nativeStore.wrapLegacy(id,raw)
   if(!cipher||nativeStore.unwrapLegacy(id,cipher)!==raw)throw Error()
   localStorage.setItem(id,'vault:'+cipher)
  }
 }catch{$('#warning').textContent='Eski tarayıcı kopyalarının tümü şifrelenemedi. Parolalı yedek indir.';$('#warning').hidden=false}
}
function currentRaw(){
 if(!nativeStore)return localStorage.getItem(key)
 const raw=nativeStore.readState()
 if(raw==='ERROR')throw Error()
 if(raw)return raw
 const legacy=legacyValue(key)
 if(legacy){normalize(JSON.parse(legacy));if(!nativeStore.commit('',legacy))throw Error()}
 return legacy
}
const themeQuery=matchMedia('(prefers-color-scheme: light)')
function read(key){
 try{return localStorage.getItem(key)}catch{$('#warning').hidden=false;return null}
}
let theme=read(key+'-theme')||'dark'
function applyTheme(){
 const light=theme==='light'||theme==='system'&&themeQuery.matches
 document.documentElement.dataset.theme=light?'light':'dark'
 $('meta[name=theme-color]').content=light?'#f6f5f1':'#101113'
 $('#theme').innerHTML=icon(light?'moon':'sun')
 $('#theme').setAttribute('aria-label',light?'Koyu temaya geç':'Açık temaya geç')
 $$('#themes button').forEach(b=>pressed(b,b.dataset.theme===theme))
}
function changeTheme(mode){
 theme=mode;applyTheme()
 try{localStorage.setItem(key+'-theme',theme)}catch{$('#warning').hidden=false}
}
$('#theme').onclick=()=>changeTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')
$$('#themes button').forEach(b=>b.onclick=()=>changeTheme(b.dataset.theme))
themeQuery.addEventListener('change',applyTheme)
applyTheme()

// @include dates.js
// @include storage.js
// @include schedule.js
let opener
function openSheet(id){
 clearTimeout(toast.timer);$('#toast').classList.remove('show')
 const sheet=$(id)
 opener=document.activeElement
 sheet.setAttribute('aria-modal','true')
 sheet.classList.add('open');sheet.querySelector('.sheet').scrollTop=0
 $('.shell').inert=true;$('.top').inert=true
 sheet.querySelector('.close').focus({preventScroll:true})
}
function closeSheet(){
 const active=$$('.overlay.open').at(-1)
 active?.classList.remove('open')
 if(!$('.overlay.open')){
  $('.shell').inert=false;$('.top').inert=false
  if(opener?.isConnected)opener.focus({preventScroll:true})
 }
}
$$('.overlay').forEach(panel=>{
 panel.querySelector('.close').onclick=closeSheet
 panel.onclick=e=>{if(e.target===panel)closeSheet()}
})
document.addEventListener('keydown',e=>{
 const current=$$('.overlay.open').at(-1)
 if(!current)return
 if($('dialog[open]'))return
 if(e.key==='Escape'){e.preventDefault();closeSheet()}
 if(e.key==='Tab'){
  const elements=Array.from(current.querySelectorAll('button,input,textarea,select,summary')).filter(el=>el.offsetWidth&&!el.disabled)
  const first=elements[0],last=elements.at(-1)
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 }
})
function goToDay(k){
 if(!validDate(k)||k>todayKey())return
 selectedDay=k;filter='all';render()
}
function goToday(){
 goToDay(todayKey());window.scrollTo(0,0)
}
$('#todayBtn').onclick=$('[data-tab=today]').onclick=goToday
function shiftWeek(delta){
 const k=dayKey(offset(parseDay(selectedDay),delta*7))
 goToDay(k>todayKey()?todayKey():k)
}
$('#prevWeek').onclick=()=>shiftWeek(-1)
$('#nextWeek').onclick=()=>shiftWeek(1)
let swipe
$('#week').addEventListener('touchstart',e=>{swipe=e.touches[0]},{passive:true})
$('#week').addEventListener('touchend',e=>{
 const end=e.changedTouches[0]
 if(!swipe||!end)return
 const x=end.clientX-swipe.clientX,y=end.clientY-swipe.clientY
 if(Math.abs(x)>55&&Math.abs(y)<35){
  if(x>0)shiftWeek(-1)
  else if(!$('#nextWeek').disabled)shiftWeek(1)
 }
 swipe=null
},{passive:true})
// @include calendar.js
function validSlot(value){
 return typeof value==='string'&&value.trim().length>0&&value.length<=24&&!value.includes('~')&&!(value in Object.prototype)
}
function validSlots(list){
 return Array.isArray(list)&&new Set(list).size===list.length&&list.every(validSlot)
}
function selectedSlots(h,k){
 const v=versionFor(h,k)
 const saved=state.slotChecks?.[k]?.[h.id]
 return saved??v.slots.slice(0,amount(h,k))
}
function setSlots(h,k,list){
 const day=(state.slotChecks??={})[k]??={}
 if(list.length)day[h.id]=list
 else delete day[h.id]
 if(!Object.keys(day).length)delete state.slotChecks[k]
}
function repeatControls(h,v){
 const controls=node('div','repeat-controls')
 const day=selectedDay
 const add=(text,value)=>{
  const el=button('',v.name+' · '+text,()=>{
   if(day===selectedDay)toggle(h,value)
  })
  el.textContent=text
  controls.append(el)
  return el
 }
 if(v.goalType==='slots'){
  const marked=selectedSlots(h,day)
  for(const slot of v.slots)pressed(add(slot,slot),marked.includes(slot))
 }else{
  add('− Azalt',-1).disabled=!amount(h)
  add('＋ Ekle',1).disabled=checked(h)
 }
 return controls
}
function toggle(h,step){
 const current=versionFor(h,selectedDay)
 if(repeats(current)&&step===undefined){
  if(current.goalType==='slots')return toast('Karttan tamamladığın vakti seç.')
  step=1
 }
 if(current.goalType==='counter'&&(amount(h)+step<0||amount(h)+step>current.target))return
 const prior=amount(h)
 if(prior&&supplement(h)&&!confirm('Bu gün zaten kayıtlı. Mevcut kaydı değiştirmek istiyor musun?'))return
 const before=structuredClone(state)
 const map=state.checks[selectedDay]||{}
 const version=versionFor(h,selectedDay)
 if(version.goalType==='slots'){
  if(!version.slots.includes(step))return
  const marked=new Set(selectedSlots(h,selectedDay))
  if(marked.has(step))marked.delete(step)
  else marked.add(step)
  setSlots(h,selectedDay,[...marked])
  if(marked.size)map[h.id]=marked.size
  else delete map[h.id]
 }else if(version.goalType==='counter'){
  if(prior+step)map[h.id]=prior+step
  else delete map[h.id]
 }else if(version.goalType&&version.goalType!=='check'){
  const value=prompt('Bugünkü toplam '+(version.unit||'adet')+' · hedef '+version.target,String(amount(h)))
  if(value===null)return
  const n=Number(value.trim().replace(',','.'))
  if(!value.trim()||!Number.isFinite(n)||n<0||n>100000)return toast('0 ile 100.000 arasında bir sayı gir.')
  if(n)map[h.id]=Math.round(n*100)/100
  else delete map[h.id]
 }else if(map[h.id])delete map[h.id]
 else map[h.id]=true
 if(Object.keys(map).length)state.checks[selectedDay]=map
 else delete state.checks[selectedDay]
 const done=checked(h)
 if(!done)delete state.logs?.[selectedDay]?.intake?.[h.id]
 if(done)delete state.outcomes?.[selectedDay]?.[h.id]
 if(prior!==amount(h))(state.events??=[]).push({day:selectedDay,name:version.name,id:h.id,before:prior,after:amount(h),at:Date.now()})
 const stored=persist()
 if(stored&&prefs.touch){
  if(nativeStore?.feedback)nativeStore.feedback(done)
  else navigator.vibrate?.(done?20:10)
 }
 const focusControl=document.activeElement?.closest('.check,.repeat-controls button')
 const focusName=focusControl?.getAttribute('aria-label')
 render(done?h.id:null)
 const updated=$$('.habit').find(el=>el.dataset.id===h.id)
 if(focusControl){
  const controls=Array.from(updated?.querySelectorAll('.check,.repeat-controls button')||[]).filter(el=>!el.disabled)
  const target=controls.find(el=>el.getAttribute('aria-label')===focusName)||controls[0]||$('#filter [aria-pressed=true]')
  target?.focus({preventScroll:true})
 }
 if(stored)offerUndo(before,done?'Tamamlandı.':amount(h)?'İlerleme kaydedildi.':'İşaret kaldırıldı.')
}
function habitRow(h,justDone){
 const v=versionFor(h,selectedDay),done=checked(h),row=node('article','habit')
 row.dataset.id=h.id
 row.classList.toggle('isdone',done)
 row.classList.toggle('counted',v.goalType&&v.goalType!=='check')
 row.classList.toggle('just-done',justDone===h.id)
 const edit=node('div','hmain')
 const name=node('span','hname',v.name)
 const schedule=v.days==='monthly'?'Her ayın '+parseDay(v.intervalStart||h.activeFrom||state.started).getDate()+'. günü':v.days==='custom'?order.filter(i=>v.weekdays.includes(i)).map(i=>weekdays[i]).join(' · '):v.days==='weekdays'?'Hafta içi':v.days==='weekends'?'Hafta sonu':''
 const r=record(h,selectedDay)
 if(!done&&(r.reason||r.alternative))name.append(node('small','',r.reason||'B planı · '+r.alternative))
 if(supplement(h)){
  const s=supplement(h),last=state.events?.findLast?.(e=>e.id===h.id&&e.day===selectedDay)
  name.append(node('small','',[s.time,s.portion,done&&state.logs?.[selectedDay]?.intake?.[h.id]?'Alındı '+state.logs[selectedDay].intake[h.id]:'',stockLeft(h)+' porsiyon kaldı',done&&last?'İşaret '+new Date(last.at).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}):''].filter(Boolean).join(' · ')))
 }
 if(schedule)name.append(node('small','',schedule))
 if(v.goalType&&v.goalType!=='check')name.append(node('small','',amount(h)+' / '+v.target+' '+(v.unit||'adet')))
 if(v.days==='flex'){
  const w=weekGoal(h,selectedDay)
  name.append(node('small','',w.done+' / '+w.goal+' gün · '+(w.complete?'Haftalık hedef tamamlandı':'Kalan '+(w.goal-w.done)+' gün')))
 }else if(v.weekly)name.append(node('small','',totals(h)+' / '+v.weekly+' gün bu hafta'))
 edit.replaceChildren(badge(v.emoji),name)
 if(repeats(v)){
  row.classList.add('repeat-habit')
  row.append(edit,button('more icon',v.name+' seçenekleri',()=>habitMenu(h),icon('more')),repeatControls(h,v))
  return row
 }
 const check=button('check',v.name+' · '+v.time,()=>toggle(h),'<span>'+icon(done||!v.goalType||v.goalType==='check'?'check':'plus')+'</span>')
 pressed(check,done)
 gestures(edit,h)
 edit.style.cursor='pointer' 
 row.append(edit,button('more icon',v.name+' seçenekleri',()=>habitMenu(h),icon('more')),check)
 return row
}
function render(justDone=null){
 state.daily??={}
 if(!validDate(state.started))state.started=startOf(state)
 const d=parseDay(selectedDay),day=info(d),today=selectedDay===todayKey()
 $('h1').textContent=today?'Bugün':selectedDay===dayKey(offset(localDay(),-1))?'Dün':format(d,{weekday:'long'})
 $('#dateText').textContent=today?format(d,{day:'numeric',month:'long',weekday:'long'}):d.getFullYear()===new Date().getFullYear()?format(d):longDate(d)
 $('#todayBtn').hidden=today
 $('.hero-label').textContent=day.flex.length?'Günlük hedefler · haftalıklar hariç':today?'Günlük ilerleme':format(d)+' ilerlemesi'
 if(!state.photo)$('.avatar').textContent=state.name?.trim().slice(0,1).toLocaleUpperCase('tr-TR')||''
 if(state.photo){
  const previous=$('.avatar img')
  const img=previous||node('img')
  if(img.src!==state.photo)img.src=state.photo
  img.alt='Profil';img.style.cssText='width:100%;height:100%;object-fit:cover;border-radius:50%'
  if(!previous)$('.avatar').replaceChildren(img)
 }else if(!$('.avatar').textContent)$('.avatar').innerHTML=icon('user')
 updateProgress(day)
 planBar(day,justDone)
 const monday=offset(d,-order.indexOf(d.getDay()))
 $('#nextWeek').disabled=dayKey(offset(monday,7))>todayKey()
 $('#week').replaceChildren(...order.map((_,i)=>dayButton(offset(monday,i))))
 $$('#filter button').forEach(b=>pressed(b,b.dataset.filter===filter))
 $('[data-filter=open]').textContent='Kalan '+(day.total-day.count)
 const list=$('#habits');list.replaceChildren()
 const picker=$('#categoryFilter'),selection=picker.value
 const categories=[...new Set([...day.habits,...day.flex].map(h=>versionFor(h,selectedDay).category).filter(x=>typeof x==='string'&&x))]
 picker.replaceChildren(new Option('Tüm kategoriler',''),...categories.map(cat=>new Option(cat,cat)))
 picker.value=categories.includes(selection)?selection:''
 picker.hidden=!categories.length
 periods.forEach((time,i)=>{
  const all=day.habits.filter(h=>{
   const t=versionFor(h,selectedDay).time
   return time===(periods.includes(t)?t:'Esnek')
  })
  const pending=all.filter(h=>!checked(h))
  const visible=(filter==='all'?all:pending).filter(h=>!picker.value||versionFor(h,selectedDay).category===picker.value)
  if(!visible.length)return
  const head=node('h3','period')
  head.innerHTML=icon(periodIcons[i]);tint(head,periodColors[i])
  head.append(time,node('span','',(all.length-pending.length)+' / '+all.length))
  const group=node('div','group')
  const collapse=button('icon',time+' bölümünü daralt veya aç',()=>{
   group.hidden=!group.hidden;collapse.textContent=group.hidden?'＋':'−';collapse.setAttribute('aria-expanded',String(!group.hidden))
   prefs['fold'+i]=group.hidden
   try{localStorage.setItem(key+'-prefs',JSON.stringify(prefs))}catch{toast('Tercih kaydedilemedi.')}
  })
  group.hidden=!!prefs['fold'+i];collapse.textContent=group.hidden?'＋':'−';collapse.setAttribute('aria-expanded',String(!group.hidden))
  head.append(collapse)
  if(prefs.doneLast)visible.sort((a,b)=>Number(checked(a))-Number(checked(b)))
  group.append(...visible.map(h=>habitRow(h,justDone)))
  list.append(head,group)
 })
 weeklyBlock(day,picker.value)
 if(!list.children.length&&!$('#weeklyList').children.length)list.append(node('p','empty',picker.value?'Bu kategoride gösterilecek alışkanlık yok.':day.total?'Tüm alışkanlıklar tamamlandı.':'Bu gün için planlanmış alışkanlık yok.'))
 syncReflection()
}
$('#categoryFilter').onchange=()=>render()
$$('#filter button').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()})
let editing=null,selectedEmoji,chosenTime,chosenDays
const catalog={
 'Hareket':[
 ['🚶','Kısa yürüyüş',1,3,10,'dk','Öğle yemeğinden sonra yakın bir rota seç.'],
 ['🏋️','Kuvvet antrenmanı',3,2,15,'dk','Bildiğin hareketlerden oluşan kısa bir program seç.'],
 ['🧘','Esneme molası',0,3,3,'dk','Sabah hazırlanırken kendine birkaç dakika ayır.'],
 ['🎵','Dans et',2,2,1,'şarkı','Sevdiğin bir şarkıyı baştan sona dinlerken hareket et.'],
 ['🚶','Açık havaya çık',1,5,5,'dk','Günün ilk molasını dışarıda geçir.'],
 ['⏱️','Masadan kalkıp hareket et',1,0,2,'mola','İki işin arasına kısa bir hareket molası koy.']
 ],
 'Uyku ve bakım':[
 ['🌙','Ekranı kapat',2,4,10,'dk','Uyumadan önce son on dakikayı ekransız geçir.'],
 ['😴','Yarın için alarmı ayarla',2,0,0,'','Yarın kalkacağın saati yatmadan önce belirle.'],
 ['🪥','Dişleri fırçala',1,0,0,'','Sabah ve akşam ayrı ayrı işaretle.'],
 ['🧺','Yarınki kıyafetini hazırla',2,3,0,'','Yatmadan önce kıyafetini seç.'],
 ['🧴','Kişisel bakım molası',2,3,5,'dk','Zaten kullandığın bakım rutinine vakit ayır.'],
 ['☀️','Perdeleri aç',0,0,0,'','Uyandıktan sonra odana gün ışığı al.']
 ],
 'Mutfak':[
 ['🚰','Su şişeni doldur',0,0,0,'','Şişeni gün içinde göreceğin bir yere koy.'],
 ['🥗','Öğününe sebze ekle',1,3,0,'','Sevdiğin bir sebzeyi seç.'],
 ['🥗','Evde yemek hazırla',2,2,0,'','Bildiğin basit bir tarifle başla.'],
 ['📝','Alışveriş listesi hazırla',3,1,0,'','Önce dolapta ne kaldığını kontrol et.'],
 ['🥗','Yarınki öğünü planla',2,3,0,'','Yarın ne yiyeceğine karar ver.'],
 ['☕','Ekransız yemek ye',1,3,1,'öğün','Telefonunu sofradan uzağa koy.']
 ],
 'Öğrenme':[
 ['📖','Kitap oku',2,4,5,'sayfa','Kitabı akşam oturduğun yerde hazır tut.'],
 ['📖','10 sayfa oku',2,3,10,'sayfa','İstersen iki oturuma böl.'],
 ['🧠','Yabancı dil çalış',3,3,5,'dk','Kısa bir diyalog dinle ve tekrar et.'],
 ['📝','Yeni kelime öğren',0,4,3,'kelime','Her kelimeyi bir cümlede kullan.'],
 ['🎯','Alıştırma çöz',1,3,3,'soru','Bir konudan üç kısa soru seç.'],
 ['📖','Öğrendiğini özetle',2,2,2,'cümle','Kaynağa bakmadan kendi sözlerinle yaz.']
 ],
 'Odak':[
 ['📝','Günü planla',0,0,3,'öncelik','Bugün bitirmek istediğin üç işi yaz.'],
 ['🎯','25 dakika odaklan',1,3,25,'dk','Tek bir iş seçip odaklanma sayacını başlat.'],
 ['⏱️','Ertelediğin işe başla',1,2,5,'dk','Sadece ilk adımı yapman yeterli.'],
 ['🌙','Bildirimleri sessize al',1,3,15,'dk','Bir çalışma aralığı boyunca gereksiz bildirimleri sustur.'],
 ['📝','Haftayı değerlendir',3,1,5,'dk','Neyi sürdürmek, neyi değiştirmek istediğini yaz.'],
 ['🎯','Yarınki ilk adımı belirle',2,0,0,'','İşe başlarken yapacağın ilk şeyi not et.']
 ],
 'Zihin':[
 ['🧘','Sessiz mola',3,3,2,'dk','Ekranları bırakıp sessizce otur.'],
 ['❤️','İyi giden bir şeyi yaz',2,0,0,'','Bugünden hatırlamak istediğin bir anı kaydet.'],
 ['📝','Günlük tut',2,3,3,'cümle','Günlük notlarım bölümüne birkaç satır yaz.'],
 ['🧠','Duygunu adlandır',2,0,0,'','Günün nasıl geçti bölümünde ruh hâlini seç.'],
 ['☕','Kendine zaman ayır',3,2,10,'dk','Sevdiğin bir şeyi sadece keyif için yap.'],
 ['🧘','Telefonsuz sabah',0,3,10,'dk','Uyandıktan sonraki ilk dakikalarda telefonu kenarda bırak.']
 ],
 'Ev düzeni':[
 ['🧹','Masayı toparla',2,3,2,'dk','Sadece çalışma yüzeyini boşalt.'],
 ['🧹','Bir çekmeceyi düzenle',3,1,0,'','Tek bir küçük alanla başla.'],
 ['✨','Yatağı topla',0,0,0,'','Odadan çıkmadan önce yatağı düzelt.'],
 ['🧴','Çantanı hazırla',2,4,0,'','Anahtar, cüzdan ve yarın gerekenleri bir araya getir.'],
 ['🧹','Mutfağı toparla',2,4,5,'dk','Önce tezgâhı boşalt.'],
 ['🧹','Eşyaları yerine koy',2,3,5,'eşya','Ortalıktaki beş eşyayı seç.']
 ],
 'İlişkiler':[
 ['❤️','Bir yakınını ara',3,1,0,'','Uzun süredir konuşmadığın birine ulaş.'],
 ['❤️','Teşekkür et',1,2,0,'','Sana yardımcı olan birine neden teşekkür ettiğini söyle.'],
 ['☕','Telefonsuz sohbet et',2,2,10,'dk','Sohbet boyunca telefonu gözden uzak tut.'],
 ['📝','Bir arkadaşına hâlini sor',3,2,0,'','Kısa ve içten bir mesaj yaz.'],
 ['❤️','Birine yardım et',3,1,0,'','Yapabileceğin küçük bir işi teklif et.'],
 ['🎵','Birlikte vakit planla',3,1,0,'','Ortak bir yürüyüş veya sohbet için zaman belirle.']
 ],
 'Bütçe ve dijital':[
 ['📝','Harcamalarını kaydet',2,0,0,'','Bugünkü harcamaları gözden geçir.'],
 ['🎯','Bütçeyi gözden geçir',3,1,10,'dk','Geçen haftanın harcamalarını kategorilere ayır.'],
 ['⏱️','Gereksiz e-postaları temizle',1,2,5,'ileti','Artık ihtiyacın olmayan iletileri ayıkla.'],
 ['✨','Fotoğrafları düzenle',3,1,10,'fotoğraf','Saklamak istediğin fotoğrafları albüme ayır.'],
 ['🎯','Yedeklerini kontrol et',3,1,0,'','Profildeki veri güvenliği bölümünden son kopyayı doğrula.'],
 ['🧹','Açık sekmeleri düzenle',2,2,3,'sekme','Sonra okuyacaklarını kaydet ve bitirdiklerini kapat.']
 ],
 'Yaratıcılık':[
 ['🎵','Enstrüman çalış',3,3,10,'dk','Sevdiğin bir parçanın tek bölümünü seç.'],
 ['✨','Serbest çizim yap',3,2,5,'dk','Kalem notunda bir nesnenin taslağını çiz.'],
 ['📝','Bir fikir kaydet',1,3,0,'','Aklına gelen ilk fikri tek satırla yaz.'],
 ['📖','Öykü yaz',2,2,50,'kelime','Kısa bir sahneyle başla.'],
 ['🎵','Yeni bir parça dinle',3,2,1,'şarkı','Daha önce dinlemediğin bir sanatçı seç.'],
 ['✨','Fotoğraf çek',3,2,1,'kare','Gün içinde dikkatini çeken bir detayı yakala.']
 ]
}
const library=Object.entries(catalog).flatMap(([category,rows])=>rows.map(([emoji,title,time,weekly,target,unit,note])=>({category,emoji,title,time:periods[time],weekly,target,unit,note})))
const foldText=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')
function showLibrary(){
 const box=$('#suggestions'),cat=$('#libraryCategory').value,q=foldText($('#libraryQuery').value.trim())
 const hits=library.filter(t=>(!cat||cat===t.category)&&foldText([t.title,t.category,t.note,t.unit].join(' ')).includes(q))
 box.replaceChildren()
 $('#libraryCount').textContent=hits.length?hits.length+' öneri · Seçtikten sonra hedefi değiştirebilirsin.':'Sonuç yok. Farklı bir kelime dene.'
 for(const t of hits){
  const exists=state.habits.some(h=>!h.activeTo&&foldText(h.name)===foldText(t.title))
  const brush=t.title==='Dişleri fırçala'
  const desc=brush?'Her gün · Sabah ve akşam':[t.target?t.target+' '+t.unit:'',t.weekly?'Haftada '+t.weekly+' gün':'Her gün',t.time].filter(Boolean).join(' · ')
  const row=button('preset-row',t.title+' · '+desc+(exists?' · Ekli':''),()=>{
   if(editing||exists)return
   loadRepeat(brush?brushing:null)
   selectedEmoji=t.emoji;chosenTime=t.time
   $('#habitName').value=t.title;$('#habitDays').value=t.weekly?'flex':'everyday'
   $('#flexGoal').value=t.weekly||3;$('#weekly').value=0
   $('#goalType').value=t.unit==='dk'?'minutes':t.target?'quantity':'check'
   $('#goal').value=t.target||1;$('#unit').value=t.unit;$('#category').value=t.category
   $('#habitNote').value=t.note;$('#planning').open=true;$('#examples').open=false
   $('#presetInfo').textContent=desc;$('#presetInfo').hidden=false
   syncForm();$('#habitForm').scrollTop=0;$('#examples summary').focus({preventScroll:true})
  })
  const copy=node('span','preset-copy',t.title)
  const words=foldText(t.title).split(/\s+/).filter(w=>w.length>=5)
  const similar=state.habits.find(h=>!h.activeTo&&words.some(w=>foldText(h.name).includes(w)))
  if(similar&&!exists)copy.append(node('small','','Benzer kayıt · '+similar.name))
  copy.append(node('small','',desc))
  row.replaceChildren(badge(t.emoji),copy,node('strong','',exists?'Ekli':'＋'))
  row.disabled=exists;box.append(row)
 }
 box.scrollTop=0
}
for(const name of Object.keys(catalog))$('#libraryCategory').add(new Option(name,name))
$('#libraryQuery').oninput=showLibrary
$('#libraryCategory').onchange=showLibrary
$('#libraryQuery').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#suggestions button:not(:disabled)')?.focus()}}
$('#examples').ontoggle=()=>{if($('#examples').open)showLibrary()}
$('#habitForm').addEventListener('input',e=>{if(!e.target.closest('#examples'))$('#presetInfo').hidden=true})
$('#librarySize').textContent=library.length
for(let n=1;n<=7;n++)$('#flexGoal').add(new Option(n+' gün',n))
let pickedSlots,availableSlots,dayRules
function loadRepeat(h){
 $('#repeatMode').value=h&&repeats(h)?h.goalType:'single'
 pickedSlots=new Set(h?.slots||brushing.slots)
 availableSlots=[...new Set([...slotNames,...pickedSlots])]
 dayRules=structuredClone(h?.dayRules||{})
 $('#customSlot').value=''
 $('#repeatCount').value=h?.goalType==='counter'?h.target:3
 $('#varied').checked=Object.keys(dayRules).length>0
 $('#varyPanel').open=$('#varied').checked
 drawSlots()
}
function drawSlots(){
 const box=$('#slotButtons')
 box.replaceChildren()
 for(const slot of availableSlots){
  const el=button('',slot,()=>{
   if(pickedSlots.has(slot)){
    pickedSlots.delete(slot)
    for(const rule of Object.values(dayRules))if(Array.isArray(rule))rule.splice(0,rule.length,...rule.filter(v=>v!==slot))
   }else pickedSlots.add(slot)
   syncForm()
  })
  el.textContent=slot
  box.append(el)
 }
}
$('#customSlot').onkeydown=e=>{
 if(e.key==='Enter'){e.preventDefault();$('#addSlot').click()}
}
$('#addSlot').onclick=()=>{
 const input=$('#customSlot'),value=input.value.trim()
 if(!validSlot(value)||availableSlots.some(s=>foldText(s)===foldText(value)))return toast('Farklı bir vakit adı yaz. ~ işareti kullanma.')
 availableSlots.push(value)
 pickedSlots.add(value)
 input.value=''
 drawSlots()
 syncForm()
}
function dailyFields(){
 const box=$('#dailyFields'),mode=$('#repeatMode').value
 box.replaceChildren()
 if(!$('#varied').checked||mode==='single')return
 for(const day of order){
  const row=node('div','daily-rule')
  row.append(node('strong','',weekdays[day]))
  if(mode==='counter'){
   const input=node('input')
   input.type='number';input.min=1;input.max=99;input.required=true
   input.setAttribute('aria-label',weekdays[day]+' tekrar')
   input.value=dayRules[day]??$('#repeatCount').value
   input.oninput=()=>{dayRules[day]=+input.value}
   row.append(input)
  }else{
   const group=node('div','repeat-controls')
   for(const slot of availableSlots.filter(x=>pickedSlots.has(x))){
    const el=button('',weekdays[day]+' · '+slot,()=>{
     const chosen=new Set(dayRules[day]||pickedSlots)
     if(chosen.has(slot))chosen.delete(slot)
     else chosen.add(slot)
     dayRules[day]=[...chosen]
     pressed(el,chosen.has(slot))
     previewPlan()
    })
    el.textContent=slot
    pressed(el,(dayRules[day]||[...pickedSlots]).includes(slot))
    group.append(el)
   }
   row.append(group)
  }
  box.append(row)
 }
}
$('#varied').onchange=syncForm
$('#repeatMode').onchange=()=>{dayRules={};$('#varied').checked=false;syncForm()}
$('#repeatCount').onchange=syncForm
function draftPlan(starts){
 const name=$('#habitName').value.trim(),days=$('#habitDays').value,ends=$('#ends').value
 const mode=$('#repeatMode').value
 const goalType=mode==='single'?$('#goalType').value:mode
 const slots=mode==='slots'?availableSlots.filter(slot=>pickedSlots.has(slot)):null
 const fields={
  name,days,time:chosenTime,emoji:selectedEmoji,weekdays:[...chosenDays],ends,
  goalType,target:goalType==='check'?1:+$('#goal').value||1,unit:goalType==='minutes'?'dk':$('#unit').value.trim(),
  weekly:days==='flex'?+$('#flexGoal').value:+$('#weekly').value||0,note:$('#habitNote').value.trim(),category:$('#category').value.trim(),
  interval:+$('#interval').value||2,intervalStart:editing?.days==='interval'&&editing.interval===+$('#interval').value?editing.intervalStart||starts:starts,
  slots,dayRules:mode!=='single'&&$('#varied').checked?structuredClone(dayRules):null
 }
 if(mode!=='single'){
  fields.target=slots?slots.length:Number($('#repeatCount').value)
  fields.unit='kez'
  if(slots)fields.time='Gün içinde'
 }
 return fields
}
function previewPlan(){
 const box=$('#previewGrid')
 if(!$('#previewPlan').open)return
 box.replaceChildren()
 const start=$(editing?'#changeDate':'#starts').value
 if(!validDate(start))return
 const draft=draftPlan(start)
 const test={...draft,id:editing?.id||'preview',activeFrom:editing?editing.activeFrom:start,pauses:editing?.pauses}
 if(draft.days==='flex')box.append(node('p','hint','Haftada '+draft.weekly+' farklı gün seçebilirsin. ◇ serbest günleri gösterir.'))
 for(const [label,first] of [['Önceki 7 gün',-7],['Başlangıçtan itibaren',0]]){
  if(first<0&&!editing)continue
  const grid=node('div','preview-week')
  for(let i=first;i<first+7;i++){
   const k=dateAfter(start,i),d=parseDay(k),h=i<0?editing:test
   const v=versionFor(h,k)
   const cell=node('div','',weekdays[d.getDay()])
   const active=editing?activeToday(h,d):baseActive(h,d)
   const target=editing&&amount(editing,k)?versionFor(editing,k).target||1:v.target||1
   cell.append(node('small','',k.slice(8)+'.'+k.slice(5,7)),node('strong','',active?(v.days==='flex'?'◇':'')+target:'–'))
   grid.append(cell)
  }
  box.append(node('p','hint',label),grid)
 }
 box.append(node('p','hint','Alt satır günlük hedefi gösterir. İşaretli günün hedefi korunur.'))
}
$('#previewPlan').ontoggle=previewPlan
$('#habitForm').addEventListener('input',previewPlan)
function savePreset(h){
 const label=prompt('Şablon adı',h.name)?.trim()
 if(!label||label.length>36)return toast('1–36 karakterlik bir ad seç.')
 const fields=['name','emoji','time','days','weekly','weekdays','interval','goalType','target','unit','slots','dayRules','category','note']
 const source=baseVersion(h,selectedDay)
 const saved=Object.fromEntries(fields.filter(k=>source[k]!==undefined).map(k=>[k,source[k]]))
 const presets=state.myPresets||[]
 if(presets.some(x=>x.label===label)&&!confirm('Aynı adlı şablon güncellensin mi?'))return
 transaction(()=>state.myPresets=[...presets.filter(x=>x.label!==label),{label,plan:saved}],'Şablon kaydedildi.')
}
function drawPresets(){
 const box=$('#myPresets')
 box.replaceChildren()
 box.hidden=!!editing||!state.myPresets?.length
 if(box.hidden)return
 box.append(node('summary','','Şablonlarım'))
 for(const preset of state.myPresets){
  const row=node('div','spread')
  row.append(action(preset.label,()=>{
   const p=preset.plan
   chosenTime=p.time;selectedEmoji=p.emoji;chosenDays=new Set(p.weekdays||order)
   loadRepeat(p)
   $('#habitName').value=p.name;$('#habitDays').value=p.days
   $('#goalType').value=repeats(p)?'check':p.goalType||'check'
   $('#goal').value=p.target||1;$('#unit').value=p.unit||''
   $('#interval').value=p.interval||2;$('#flexGoal').value=p.weekly||3
   $('#weekly').value=p.days==='flex'?0:p.weekly||0
   $('#habitNote').value=p.note||'';$('#category').value=p.category||''
   $('#starts').value=today();$('#ends').value=''
   box.open=false;$('#examples').open=false;syncForm()
  }),action('Sil',()=>{
   if(!confirm(preset.label+' şablonu silinsin mi?'))return
   state.myPresets=state.myPresets.filter(x=>x!==preset)
   persist();drawPresets()
  }))
  box.append(row)
 }
}
function syncForm(){
 const mode=$('#repeatMode').value
 const multi=mode!=='single'
 $('#slotPicker').hidden=mode!=='slots'
 $('#counterField').hidden=$('#repeatCount').disabled=mode!=='counter'
 $('#timeField').hidden=mode==='slots'
 $('#repeatHint').hidden=!multi
 $('#repeatHint').textContent=mode==='slots'?'En az iki vakit seç. Tümünü işaretlediğinde gün tamamlanır.':'Her dokunuş bir tekrar ekler. Hedefe ulaşınca gün tamamlanır.'
 $$('#slotButtons button').forEach((el,i)=>pressed(el,pickedSlots.has(availableSlots[i])))
 $('#varyPanel').hidden=!multi
 dailyFields()
 previewPlan()
 $('#goalType').parentElement.hidden=multi
 $('#goal').disabled=multi||$('#goalType').value==='check'
 const flex=$('#habitDays').value==='flex'
 $('#flexField').hidden=!flex
 $('#weekly').parentElement.hidden=flex
 $('#changeField').hidden=!editing
 if(editing){
  const date=$('#changeDate').value
  $('#changeHint').textContent=validDate(date)?longDate(parseDay(date))+' ve sonrasında geçerli. Önceki günler korunur.':'Başlangıç tarihi seç.'
 }
 $$('#symbols button').forEach((el,i)=>pressed(el,selectedEmoji===symbols[i][0]))
 $$('#habitTime button').forEach((el,i)=>pressed(el,periods[i]===chosenTime))
 $$('#weekdayChoice button').forEach((el,i)=>pressed(el,chosenDays.has(weekdays.indexOf(el.textContent))))
 $('#weekdayChoice').hidden=$('#habitDays').value!=='custom'
 $('#intervalField').hidden=$('#habitDays').value!=='interval'
 $('#goalFields').hidden=multi||$('#goalType').value==='check'
 if(!editing)$('#starts').min=$('#habitDays').value==='once'?'':todayKey()
 $('#unit').disabled=$('#goalType').value==='minutes'
}
for(const [emoji,id,color,label] of symbols){
 const el=button('option',label,()=>{selectedEmoji=emoji;syncForm()},icon(id))
 tint(el,color);el.title=label
 $('#symbols').append(el)
}
for(const time of periods)$('#habitTime').append(button('',time,()=>{chosenTime=time;syncForm()}))
for(const i of order)$('#weekdayChoice').append(button('daychoice',weekdays[i],()=>{
 if(chosenDays.has(i))chosenDays.delete(i);else chosenDays.add(i)
 syncForm()
}))
function openForm(h){
 $$('#habitForm [aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'))
 editing=h||null
 $('#previewPlan').open=false
 $('#myPresets').open=false
 drawPresets()
 $('#examples').open=false;$('#libraryQuery').value='';$('#libraryCategory').value='';$('#presetInfo').hidden=true
 chosenDays=new Set(h?.weekdays?.length?h.weekdays:order)
 selectedEmoji=h?.emoji||'✨';chosenTime=h?.time||'Sabah'
 $('#sheetTitle').textContent=h?'Alışkanlığı düzenle':'Yeni alışkanlık'
 $('#setReminder').checked=false
 $('#editReminder').hidden=!h
 $('#editReminder').textContent=h&&state.reminders?.[h.id]?'Kaydet ve bildirim saatlerini düzenle':'Kaydet ve bildirim ekle'
 $('#saveHabit').textContent=h?'Değişiklikleri kaydet':'Alışkanlığı ekle'
 $('#habitName').value=h?.name||''
 $('#habitDays').value=h?.days||'everyday'
 $('#deleteHabit').hidden=!h;$('#examples').hidden=!!h
 $('#flexGoal').value=String(h?.weekly||3)
 $('#changeDate').min=todayKey()
 $('#changeDate').value=[todayKey(),h?.activeFrom,h?.versions?.at(-1)?.from].filter(Boolean).sort().at(-1)
 $('#changeDate').disabled=!h
 $('#effective').textContent=h?'İşaretli günlerin kayıtları korunur.':selectedDay===todayKey()?'':'Yeni alışkanlık bugünden itibaren görünür.'
 $('#planning').open=false
 loadRepeat(h)
 $('#goalType').value=h&&repeats(h)?'check':h?.goalType||'check'
 $('#goal').value=h?.target||1
 $('#unit').value=h?.unit||''
 $('#starts').value=h?.activeFrom||todayKey()
 $('#starts').disabled=!!h
 $('#starts').min=todayKey()
 $('#ends').value=h?.ends||''
 $('#interval').value=h?.interval||2
 $('#weekly').value=h?.days==='flex'?0:h?.weekly||0
 $('#habitNote').value=h?.note||''
 $('#category').value=h?.category||''
 $('#pauseHabit').hidden=!h
 $('#resumeHabit').hidden=!h?.pauses?.some(p=>p.until>todayKey())
 const fixed=h?.id==='brush-am'&&h.goalType==='slots'
 $('#repeatMode').disabled=fixed
 $('#slotPicker').inert=fixed
 $('#repeatMode').parentElement.style.display=fixed?'none':''
 $('#fixedBrush').hidden=!fixed
 syncForm();openSheet('#overlay')
}
$('#editReminder').onclick=()=>{
 if(!editing)return
 // Save the current form first, so changes to slots and schedules are retained.
 $('#setReminder').checked=true
 $('#habitForm').requestSubmit()
}
$('#navAdd').onclick=$('#addBtn').onclick=$('#desktopAdd').onclick=()=>openForm()
$('#habitDays').onchange=()=>{
 if(!editing)$('#starts').value=$('#habitDays').value==='once'?selectedDay:todayKey()
 syncForm()
}
$('#changeDate').onchange=syncForm
$('#goalType').onchange=syncForm
$('#resumeHabit').onclick=()=>{
 if(!editing)return
 const before=structuredClone(state),today=todayKey()
 editing.pauses=editing.pauses.filter(p=>p.from<today).map(p=>p.until>today?{...p,until:today}:p)
 const stored=persist();closeSheet();render()
 if(stored)offerUndo(before,'Ara kaldırıldı.')
}
$('#pauseHabit').onclick=()=>{
 if(!editing)return
 const days=prompt('Kaç gün ara vermek istersin? Ara yarın başlar.','7')
 if(days===null)return
 if(!/^\d+$/.test(days)||+days<1||+days>365)return toast('1 ile 365 arasında gün gir.')
 const before=structuredClone(state)
 const tomorrow=offset(localDay(),1)
 ;(editing.pauses??=[]).push({from:dayKey(tomorrow),until:dayKey(offset(tomorrow,+days))})
 const stored=persist();closeSheet();render()
 if(stored)offerUndo(before,'Ara planlandı.')
}
$('#habitForm').addEventListener('focusin',e=>{
 if(e.target.matches('input,textarea,select'))requestAnimationFrame(()=>e.target.scrollIntoView({block:'nearest'}))
})
$('#habitForm').addEventListener('invalid',e=>{
 const detail=e.target.closest('details')
 if(detail)detail.open=true
 e.target.setAttribute('aria-invalid','true')
},true)
$('#habitForm').addEventListener('input',e=>e.target.removeAttribute('aria-invalid'))
$('#habitForm').onsubmit=e=>{
 e.preventDefault()
 const name=$('#habitName').value.trim(),days=$('#habitDays').value
 if(!name){$('#habitName').focus();return}
 if(days==='custom'&&!chosenDays.size)return toast('En az bir gün seç.')
 const sameName=h=>h!==editing&&!h.activeTo&&h.name.trim().toLocaleLowerCase('tr-TR')===name.toLocaleLowerCase('tr-TR')
 if(state.habits.some(sameName)&&!confirm('Aynı isimde bir alışkanlık var. Yine de kaydedilsin mi?'))return
 const change=$('#changeDate').value
 if(editing&&(!validDate(change)||change<todayKey()||change<editing.activeFrom))return toast('Bugün veya daha sonraki bir günü seç.')
 if(editing&&editing.versions?.some(v=>v.from>change)&&!confirm('Bu tarihten sonraki ileri tarihli planların yerine yeni plan uygulansın mı?'))return
 const starts=editing?change:$('#starts').value||todayKey(),ends=$('#ends').value
 if(!validDate(starts)){ $('#planning').open=true;return toast('Geçerli bir başlangıç tarihi seç.') }
 if(ends&&ends<starts){$('#planning').open=true;$('#ends').focus();return toast('Bitiş tarihi başlangıçtan önce olamaz.')}
 const fields=draftPlan(starts)
 if(editing?.id==='brush-am'&&editing.goalType==='slots')Object.assign(fields,brushing,{dayRules:null})
 const {slots}=fields
 if(slots&&slots.length<2)return toast('En az iki vakit seç.')
 if(slots&&Object.values(fields.dayRules||{}).some(rule=>!rule.length))return toast('Her gün için en az bir vakit seç.')
 let deferred=false
 if(editing){
  const h=editing
  if(!h.versions){
   const {id,activeFrom,activeTo,pauses,...previous}=h
   h.versions=[{...previous,from:'0001-01-01'}]
  }
  const effective=change
  const recorded=amount(h,effective)?baseVersion(h,effective):null
  h.versions=h.versions.filter(v=>v.from<effective)
  h.versions.push({from:effective,...fields})
  if(recorded&&(JSON.stringify(recorded.dayRules??null)!==JSON.stringify(fields.dayRules)||(recorded.target||1)!==fields.target||(recorded.goalType||'check')!==fields.goalType||(recorded.unit||'')!==fields.unit||JSON.stringify(recorded.slots??null)!==JSON.stringify(slots))){
   deferred=true
   Object.assign(h.versions.at(-1),{dayRules:recorded.dayRules??null,slots:recorded.slots??null,target:recorded.target||1,goalType:recorded.goalType||'check',unit:recorded.unit||''})
   h.versions.push({from:dateAfter(effective,1),...fields})
  }
  Object.assign(h,fields)
 }else{
  state.habits.push({id:'h-'+crypto.randomUUID(),activeFrom:starts,...fields})
  selectedDay=starts<=todayKey()?starts:todayKey();filter='all'
 }
 const savedHabit=editing||state.habits.at(-1)
 const configureReminder=$('#setReminder').checked
 const stored=persist();closeSheet();render()
 if(stored&&configureReminder)reminders(savedHabit)
 if(stored)toast(deferred?'Bugünkü kayıt korundu. Yeni hedef yarın başlıyor.':editing?'Değişiklikler kaydedildi':'Alışkanlık eklendi')
}
$('#deleteHabit').onclick=()=>{
 if(!editing||!confirm('“'+editing.name+'” aktif listeden kaldırılsın mı? Geçmişin korunur. Profil → Arşiv bölümünden geri alabilirsin.'))return
 const before=structuredClone(state)
 editing.activeTo=amount(editing,todayKey())?todayKey():dayKey(offset(localDay(),-1))
 const stored=persist();closeSheet();render()
 if(stored)offerUndo(before,'Alışkanlık arşivlendi.')
}
function saveEntry(){
 const daily=state.daily[selectedDay]
 if(!daily.mood&&!daily.note)delete state.daily[selectedDay]
 persist()
 const dot=$('#week .selected')
 dot.classList.toggle('has-record',!!(state.checks[selectedDay]||state.daily[selectedDay]))
}
moods.forEach((label,i)=>{
 $('#moods').append(button('mood',label,()=>{
  const entry=state.daily[selectedDay]??={}
  if(entry.mood===i+1)delete entry.mood;else entry.mood=i+1
  saveEntry();syncReflection()
 },face(i)))
})
function syncReflection(){
 const entry=state.daily[selectedDay]||{}
 $('#reflectionDate').textContent=format(parseDay(selectedDay))
 $('#dailyNote').value=entry.note||''
 $$('.mood').forEach((el,i)=>pressed(el,entry.mood===i+1))
}
$('#dailyNote').oninput=e=>{
 const entry=state.daily[selectedDay]??={}
 entry.note=e.target.value;saveEntry()
}
function listEntries(){
 const entries=$('#entries');entries.replaceChildren()
 const search=$('#journalSearch').value.trim().toLocaleLowerCase('tr-TR')
 const keys=Object.keys(state.daily).filter(k=>{
  const entry=state.daily[k]
  return (entry.note||entry.mood)&&(!search||String(entry.note||'').toLocaleLowerCase('tr-TR').includes(search))
 }).sort().reverse()
 for(const k of keys){
  const entry=state.daily[k],title=longDate(parseDay(k))
  const item=button('entry',title,()=>{
   closeSheet();goToDay(k);$('.reflection').scrollIntoView({block:'center'})
  })
  const head=node('strong','row',title)
  if(moods[entry.mood-1])head.insertAdjacentHTML('afterbegin',face(entry.mood-1))
  item.replaceChildren(head,node('span','sub',entry.note||moods[entry.mood-1]))
  entries.append(item)
 }
 if(!keys.length)entries.append(node('p','empty','Bir güne eklediğin notlar ve ruh hâlin burada görünür.'))
}
$('#journalSearch').oninput=listEntries
$('#journal').onclick=()=>{
 $('#journalSearch').value='';listEntries()
 closeSheet();openSheet('#journalOverlay')
}
function metrics(el,pairs){
 el.replaceChildren()
 for(const [value,title] of pairs){
  const box=node('div')
  box.append(node('b','',value),node('small','',title))
  el.append(box)
 }
}
let statsByPeriod=false
$('#allStats').onclick=()=>{statsByPeriod=false;drawStats()}
$('#periodStats').onclick=()=>{statsByPeriod=true;drawStats()}
function periodTotals(days){
 const totals=new Map()
 for(const day of days)for(const h of day.habits){
  const v=versionFor(h,day.k)
  const slots=v.goalType==='slots'?v.slots:[v.time]
  const marked=v.goalType==='slots'?selectedSlots(h,day.k):checked(h,day.k)?slots:[]
  for(const name of slots){
   const item=totals.get(name)||{count:0,total:0,reasons:new Map()}
   item.total++
   if(marked.includes(name))item.count++
   else{
    const reason=record(h,day.k).reason
    if(reason)item.reasons.set(reason,(item.reasons.get(reason)||0)+1)
   }
   totals.set(name,item)
  }
 }
 return totals
}
function weeklyAdvice(notes){
 const days=Array.from({length:7},(_,i)=>offset(localDay(),i-7)).filter(d=>dayKey(d)>=state.started).map(info)
 const ranked=[...periodTotals(days)].filter(([,v])=>v.total>v.count).sort((a,b)=>(b[1].total-b[1].count)-(a[1].total-a[1].count))
 if(!ranked.length)return
 const [name,item]=ranked[0]
 const reasons=[...item.reasons].sort((a,b)=>b[1]-a[1]).map(([why,n])=>why+' ('+n+')')
 const box=node('details')
 box.append(node('summary','','Son '+days.length+' tamamlanmış gün'))
 box.append(node('p','hint',name+' · '+(item.total-item.count)+' / '+item.total+' planlı kayıt eksik. '+(reasons.length?reasons.join(' · '):'Aksama nedeni girilmemiş.')))
 const advice=reasons[0]?.startsWith('Vaktim yetmedi')?'Bu vakitteki bir alışkanlık için daha kısa bir B planı dene.':'Bu vakitteki bir alışkanlığı her gün yaptığın bir işe bağlamayı dene.'
 box.append(node('p','hint',advice))
 notes.append(box)
}
function drawStats(){
 const days=Array.from({length:rangeDays},(_,i)=>info(offset(localDay(),i-rangeDays+1)))
 const tracked=days.filter(x=>x.k>=state.started)
 const total=tracked.reduce((n,x)=>n+x.total,0),count=tracked.reduce((n,x)=>n+x.count,0)
 const streaks=new Map(state.habits.map(h=>[h.id,streak(h)]))
 metrics($('#statsMetrics'),[[total?'%'+Math.round(100*count/total):'—','Tamamlanma'],[count+' / '+total,'Yapılan'],[Math.max(0,...streaks.values())+' gün','En iyi aktif seri']])
 $('#since').textContent='Takip başlangıcı '+longDate(parseDay(state.started))+'.'+(tracked.length<rangeDays?' Önceki günler hesaba katılmaz.':'')
 $$('#range button').forEach(b=>pressed(b,+b.dataset.range===rangeDays))
 const previous=Array.from({length:rangeDays},(_,i)=>info(offset(localDay(),i-2*rangeDays+1))).filter(x=>x.k>=state.started)
 const prevTotal=previous.reduce((n,x)=>n+x.total,0),prevDone=previous.reduce((n,x)=>n+x.count,0)
 const change=total&&prevTotal?Math.round(count*100/total)-Math.round(prevDone*100/prevTotal):null
 const buckets=order.map(i=>{
  const xs=tracked.filter(x=>x.d.getDay()===i)
  const total=xs.reduce((n,x)=>n+x.total,0),count=xs.reduce((n,x)=>n+x.count,0)
  return {i,total,count}
 }).filter(x=>x.total>0)
 buckets.sort((a,b)=>b.count/b.total-a.count/a.total)
 const notes=$('#insights');notes.replaceChildren(node('h3','','Dönem özeti'))
 if(change!==null)notes.append(node('p','hint',change===0?'Önceki dönemle aynı tamamlanma oranı.':'Önceki döneme göre '+(change>0?'+':'')+change+' yüzde puan.'))
 if(tracked.length>=7&&buckets[0]?.count)notes.append(node('p','hint','En yüksek tamamlanma oranı · '+weekdays[buckets[0].i]+' (%'+Math.round(buckets[0].count*100/buckets[0].total)+')'))
 if(tracked.length>=7&&total){
  const ranked=state.habits.map(h=>{
   const planned=tracked.filter(x=>x.habits.includes(h)),done=planned.filter(x=>checked(h,x.k)).length
   return {name:h.name,count:planned.length,missed:planned.length-done}
  }).filter(x=>x.count>=3).sort((a,b)=>b.missed-a.missed)
  if(ranked[0]?.missed)notes.append(node('p','hint','En çok eksik kalan · '+ranked[0].name+' ('+ranked[0].missed+' gün)'))
 }
 if(notes.children.length===1)notes.append(node('p','hint','Karşılaştırma için yeterli kayıt yok.'))
 notes.append(action('Kayıtlar ve aksama sebepleri',()=>summaryDetails(tracked)))
 weeklyAdvice(notes)
 const explanation=node('details')
 explanation.append(node('summary','','Oranlar nasıl hesaplanıyor?'),node('p','hint','Bugün dahil, planlanan ve henüz işaretlenmeyen görevler eksik sayılır. Gelecek günler ve plansız günler dışarıda kalır. İzin günleri yalnız kayıt varsa görünür. Serbest haftalık hedefler ayrı hesaplanır. Vakitli görevlerde her vakit kendi satırına katkı yapar.'))
 notes.append(explanation)
 const weekly=new Map()
 for(const day of tracked)for(const h of day.flex){
  const w=weekGoal(h,day.k),id=h.id+'|'+w.days[0].key+'|'+w.goal
  const partial=w.days.some(x=>x.key<tracked[0].k||x.key>today()||!x.eligible)
  weekly.set(id,(partial?'Kısmi hafta · ':'')+versionFor(h,day.k).name+' · '+format(w.days[0].date)+' – '+format(w.days[6].date)+' · '+w.done+'/'+w.goal+(w.complete?' ✓':''))
 }
 if(weekly.size){
  notes.append(node('h3','','Haftalık hedefler'),node('p','hint','Günlük puandan ayrı hesaplanır. Döneme dokunan haftalar tam gösterilir.'))
  for(const text of [...weekly.values()].reverse())notes.append(node('p','hint',text))
 }
 const chart=$('#statsChart'),detail=$('#statDetail')
 chart.replaceChildren()
 chart.classList.toggle('daily-grid',rangeDays>=14)
 function select(x){
  const text=format(x.d)+' · '+(x.k<state.started?'Kayıt yok':x.total?x.count+' / '+x.total+' tamamlandı':'Plan yok')
  detail.replaceChildren(text);detail.insertAdjacentHTML('beforeend',icon('forward'))
  detail.onclick=()=>{closeSheet();goToDay(x.k);window.scrollTo(0,0)}
  $$('#statsChart button').forEach(b=>pressed(b,b.dataset.date===x.k))
 }
 for(const x of days){
  const desc=x.k<state.started?'Kayıt yok':x.count+' / '+x.total
  const b=button('',format(x.d)+' '+desc,()=>select(x)),bar=node('i',x.count?'':'zero')
  b.dataset.date=x.k;bar.style.height=x.rate+'%';if(x.k<state.started)bar.style.opacity='.32'
  if(rangeDays>=14){
   b.style.background=x.k<state.started?'var(--bg)':x.count?'color-mix(in srgb,var(--accent) '+Math.max(14,x.rate)+'%,var(--sub))':'var(--sub)'
   if(rangeDays<=30)bar.textContent=x.d.getDate()
  }
  b.replaceChildren(bar);chart.append(b)
 }
 $('#axis').hidden=rangeDays>=14
 $('#axis').replaceChildren(...(rangeDays===7?days.map(x=>node('span','',weekdays[x.d.getDay()])):[days[0],days[14],days.at(-1)].map(x=>node('span','',format(x.d,{month:'short',day:'numeric'})))))
 select(days.at(-1))
 $('#chartScroll').scrollTop=$('#chartScroll').scrollHeight
 $('#breakdownTitle').textContent=statsByPeriod?'Vakitlere göre':'Alışkanlık bazında'
 const list=$('#statsList');list.replaceChildren()
 pressed($('#periodStats'),statsByPeriod);pressed($('#allStats'),!statsByPeriod)
 if(statsByPeriod){
  const totals=periodTotals(tracked)
  const labels=[...new Set([...periods,...totals.keys()])]
  labels.forEach(time=>{
   const i=Math.max(0,periods.indexOf(time))
   const {count,total}=totals.get(time)||{count:0,total:0}
   const row=node('div','stat-item'),copy=node('div'),chip=node('span','hicon')
   tint(row,periodColors[i]);chip.innerHTML=icon(periodIcons[i])
   copy.append(node('strong','',time),node('p','hint',total?count+' / '+total+' tamamlandı · %'+Math.round(count*100/total):'Bu dönemde plan yok.'))
   row.append(chip,copy);list.append(row)
  })
  return
 }
 for(const h of state.habits){
  const planned=tracked.filter(x=>x.habits.includes(h)),done=planned.filter(x=>checked(h,x.k)).length
  if(!planned.length)continue
  const rate=Math.round(done*100/planned.length),row=node('div','stat-item'),copy=node('div'),top=node('div','spread')
  top.append(node('span','',h.name),node('span','','%'+rate))
  const rail=node('div','rail'),fill=node('div')
  tint(row,symbolFor(h.emoji)[2]);fill.style.width=rate+'%';rail.append(fill)
  const streakCount=streaks.get(h.id)
  copy.append(top,rail,node('small','',done+' / '+planned.length+' gün'+(streakCount?' · '+streakCount+' günlük seri':'')))
  const repeated=planned.filter(day=>repeats(versionFor(h,day.k)))
  if(repeated.length){
   const target=repeated.reduce((n,day)=>n+versionFor(h,day.k).target,0)
   const hit=repeated.reduce((n,day)=>n+Math.min(amount(h,day.k),versionFor(h,day.k).target),0)
   copy.append(node('small','',hit+' / '+target+' tekrar · %'+Math.round(hit*100/target)))
  }
  row.append(badge(h.emoji),copy);list.append(row)
 }
 if(!list.children.length)list.append(node('p','empty','Bu dönemde planlanmış alışkanlık yok.'))
}
$('[data-tab=stats]').onclick=()=>{drawStats();openSheet('#statsOverlay')}
$$('#range button').forEach(b=>b.onclick=()=>{rangeDays=+b.dataset.range;drawStats()})
function renderProfile(){
 copyStatus()
 $('#profileName').value=state.name||''
 $('#personalGoal').value=state.goal||''
 $('#photoLine').replaceChildren();profilePhoto()
 $('#profileHeading').textContent=state.name||'Profilim'
 $('#profileAvatar').replaceChildren(...Array.from($('.avatar').childNodes,el=>el.cloneNode(true)))
 $('#joined').textContent='Takip başlangıcı · '+longDate(parseDay(state.started))
 const byId=new Map(state.habits.map(h=>[h.id,h]))
 const checks=Object.entries(state.checks).map(([k,map])=>Object.keys(map).filter(id=>byId.has(id)&&checked(byId.get(id),k)).length)
 metrics($('#profileSummary'),[[state.habits.filter(h=>!h.activeTo).length,'Alışkanlık'],[checks.reduce((n,x)=>n+x,0),'Tamamlanan'],[checks.filter(Boolean).length,'Kayıtlı gün']])
 const manage=$('#manageList');manage.replaceChildren()
 const habits=state.habits.filter(h=>!h.activeTo)
 for(const h of habits){
  const row=node('div','archive-row spread')
  const index=state.habits.indexOf(h)
  const move=step=>{
   const before=structuredClone(state)
   const neighbor=habits[habits.indexOf(h)+step]
   if(!neighbor)return
   const other=state.habits.indexOf(neighbor)
   ;[state.habits[index],state.habits[other]]=[state.habits[other],state.habits[index]]
   const stored=persist();render();renderProfile()
   if(stored)offerUndo(before,'Sıra güncellendi.')
  }
  const up=button('icon',h.name+' yukarı taşı',()=>move(-1),icon('back'))
  const down=button('icon',h.name+' aşağı taşı',()=>move(1),icon('forward'))
  up.style.transform='rotate(90deg)';down.style.transform='rotate(90deg)'
  up.disabled=h===habits[0];down.disabled=h===habits.at(-1)
  row.append(badge(h.emoji),node('span','hname',h.name),up,down,button('',h.name+' düzenle',()=>{closeSheet();openForm(h)},icon('more')))
  manage.append(row)
 }
 if(!habits.length)manage.append(node('p','empty','Aktif alışkanlık yok.'))
 const list=$('#archiveList');list.replaceChildren()
 for(const h of state.habits.filter(h=>h.activeTo&&!h.combinedInto)){
  const row=node('div','archive-row spread')
  row.append(badge(h.emoji),node('span','hname',h.name),button('','Geri al',()=>{
   const before=structuredClone(state)
   const from=dayKey(offset(parseDay(h.activeTo),1))
   if(from<todayKey())(h.pauses??=[]).push({from,until:todayKey()})
   delete h.activeTo;const stored=persist();render();renderProfile();if(stored)offerUndo(before,'Alışkanlık geri alındı.')
  }))
  list.append(row)
 }
 if(!list.children.length)list.append(node('p','empty','Arşivlenmiş alışkanlık yok.'))
}
function openProfile(){renderProfile();openSheet('#profileOverlay')}
$('#profileBtn').onclick=$('#navSettings').onclick=openProfile
$('#profileForm').onsubmit=e=>{
 e.preventDefault();state.name=$('#profileName').value.trim();state.goal=$('#personalGoal').value.trim()
 const stored=persist();render();renderProfile();if(stored)toast('Profil kaydedildi')
}
function exportFile(filename,type,contents){
 if(nativeStore&&(!contents.includes('"format":"rutin-locked-v1"')||type!=='application/json')&&!confirm('Bu dosya şifresiz olacak. Devam edilsin mi?'))return
 if(window.RutinAndroid){window.RutinAndroid.exportFile(filename,type,contents);return}
 const a=node('a')
 a.href=URL.createObjectURL(new Blob([contents],{type}))
 a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
const diagnostics={script:0,promise:0,write:0}
window.addEventListener('error',()=>diagnostics.script++)
window.addEventListener('unhandledrejection',()=>diagnostics.promise++)
function diagnosticPanel(){
 const body=panel('Sorun raporu')
 body.append(node('p','hint','Kaydetmek istediğin bilgileri seç. Dosya içeriğini aşağıda görebilirsin.'))
 const fields=[
  ['Sürüm ve ortam','app',()=>({version:'5.0.3',android:!!nativeStore,test:!!nativeStore?.testBuild?.()})],
  ['Bu oturumdaki hata sayıları','errors',()=>({...diagnostics})],
  ['Bildirim izinleri','notifications',()=>({enabled:!!nativeStore?.notifications?.(),exact:!!nativeStore?.exactAllowed?.()})],
  ['Depo ve yedek durumu','storage',()=>({blocked,folder:!!nativeStore?.enabled?.()})]
 ]
 const preview=node('pre')
 preview.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere'
 const save=action('Dosyayı kaydet',()=>exportFile('Rutin-rapor.json','application/json',preview.textContent),true)
 function draw(){
  const report={}
  for(const [input,key,value] of choices)if(input.checked)report[key]=value()
  preview.textContent=JSON.stringify(report,null,2)
  save.disabled=!Object.keys(report).length
 }
 const choices=fields.map(([title,key,value],i)=>{
  const label=node('label','row',title),input=node('input')
  input.type='checkbox';input.checked=i<2;input.onchange=draw
  label.append(input);body.append(label)
  return [input,key,value]
 })
 body.append(preview,save)
 draw()
}
$('#aboutRutin').onclick=()=>{
 const body=panel('Rutin 5.0.3')
 body.append(node('h3','','Bu sürümde'),node('p','hint','Tek elle kullanım, yenilenen istatistikler, fotoğraflı kayıtlar için performans iyileştirmeleri ve seçilebilir sorun raporu.'))
 const current=!!lastCopy&&lastCopy===savedRaw
 body.append(node('h3','','Güncelleme öncesi'),node('p','panel',current?'Doğrulanan kopya son kayıtla eşleşiyor.':'Güncel kopyayı doğrula. APK açıldığında Güncelle seçeneğini kullan.'))
 body.append(action('Parolalı yedek indir',()=>$('#privateCopy').click(),true),action('Yedek dosyasını kontrol et',()=>{closeSheet();openProfile();$('#verifyCopy').click()}),action('Sorun raporu hazırla',diagnosticPanel))
}
function copyStatus(){
 if(nativeStore?.locked){
  $('#lock').hidden=false
  $('#lock').textContent=nativeStore.locked()?'Uygulama kilidini kapat':'Uygulama kilidini aç'
  $('#lock').onclick=()=>nativeStore.canLock()?nativeStore.toggleLock():toast('Android 11 veya üzeri ve cihaz ekran kilidi gerekli.')
 }
 if(nativeStore?.storage){
  const free=nativeStore.storage()
  $('#capacity').textContent='Rutin 5.0.3 · '+(free/1073741824).toFixed(1)+' GB boş alan'+(free<100000000?' · Yer açıp yedekle.':'')
 }
 if(nativeStore)$('#folderCopy').textContent=nativeStore.enabled()?'Otomatik klasör yedeğini durdur':'Otomatik klasör yedeğini aç'
 const stamp=Number(read(key+'-last'))
 $('#saveStamp').textContent=(nativeStore?'Android SQLite':'Bu tarayıcı')+(stamp?' · Son kayıt '+new Date(stamp).toLocaleString('tr-TR'):'')
 if(nativeStore){
  $('#saveStamp').textContent+=' '+nativeStore.status()
  $('#backupHint').textContent='Cihaz kopyaları uygulama kaldırılınca silinir. Klasör yedeğini yeniden aç ve parolanı ayrıca sakla. Eski dosyalar şifresiz kalabilir.'
 }
 const current=lastCopy&&lastCopy===JSON.stringify(state)
 $('#copyStatus').textContent=(folder?'Klasör yedeği açık. Sayfayı yenileyince tekrar klasör seç. ':'')+
 (current?'Son kontrol sırasında dosya mevcut kayıtlarla eşleşti. ': 'Elle seçilmiş güncel dosya doğrulanmadı. ')+copyNote+
 ' Klasör yedeği parolalıdır. Düz JSON ve CSV şifresizdir. Cihazında özel bir klasör kullan.'
}
function pack(raw){return '{"format":"rutin-backup-v1","data":'+raw+'}'}
let folderPassword=null
function writeCopy(raw){
 const target=folder,id=sessionId,date=todayKey(),pass=folderPassword
 copyNote='Kopya yazılıyor.'
 queue=queue.then(async()=>{
  if(target!==folder)return
  const file=await target.getFileHandle('Rutin-'+date+'-'+id+'.json',{create:true})
  const stream=await file.createWritable()
  const data=await protect(pass,pack(raw))
  await stream.write(data)
  await stream.close()
  if(await (await file.getFile()).text()!==data)throw Error()
  if(target===folder){lastCopy=raw;copyNote='Klasör kopyası doğrulandı. '+new Date().toLocaleTimeString('tr-TR');copyStatus()}
 }).catch(()=>{
  if(target!==folder)return
  folder=null;lastCopy='';copyNote='Klasöre yazılamadı. Yedek indir.'
  $('#folderCopy').textContent='Bu oturumda klasöre yedekle'
  copyStatus();toast(copyNote)
 })
}
$('#folderCopy').hidden=typeof window.showDirectoryPicker!=='function'
$('#folderCopy').onclick=async()=>{
 if(folder){folder=null;folderPassword=null;copyNote='Klasör yedeği durduruldu.';$('#folderCopy').textContent='Bu oturumda klasöre yedekle';copyStatus();return}
 if(blocked)return toast('Önce geçerli kaydı geri yükle.')
 try{
  folderPassword=await passwordDialog(false)
  if(!folderPassword)return
  folder=await window.showDirectoryPicker({mode:'readwrite'})
  sessionId=crypto.randomUUID()
  $('#folderCopy').textContent='Klasör yedeğini durdur'
  writeCopy(JSON.stringify(state));copyStatus()
 }catch(e){folder=null;if(e.name!=='AbortError')toast('Klasör açılamadı. Yedek indir seçeneğini kullan.')}
}
$('#profileExport').onclick=()=>{
 if(blocked)return toast('Kayıt okunamadı. Yerel kopyaları kontrol et.')
 exportFile('rutin-yedek-'+todayKey()+'-'+Date.now()+'.json','application/json',pack(JSON.stringify(state)))
}
$('#verifyCopy').onclick=()=>$('#copyInput').click()
$('#copyInput').onchange=async e=>{
 const file=e.target.files[0];e.target.value=''
 if(!file)return
 try{
  const x=await readBackup(file)
  if(x.format!=='rutin-backup-v1')throw Error()
  const raw=JSON.stringify(x.data)
  normalize(x.data)
  lastCopy=raw
  if(raw===JSON.stringify(state)){
   try{localStorage.setItem(key+'-verifiedAt',String(Date.now()))}catch{}
  }
  copyNote=raw===JSON.stringify(state)?Object.keys(x.data.checks).length+' günün kaydı bulundu.':'Seçtiğin dosyanın içeriği farklı. Yeni yedek indir.'
 }catch{lastCopy='';copyNote='Dosya doğrulanamadı. Yeni yedek indir.'}
 copyStatus()
}
$('#profileImport').onclick=()=>$('#importFile').click()
$('#importFile').onchange=async e=>{
 const f=e.target.files[0];e.target.value=''
 if(!f)return
 try{
  const x=await readBackup(f),next=normalize(x.data||x)
  if(!validDate(next.started)||next.started>todayKey())next.started=startOf(next)
  const body=panel('Yedeği geri yükle')
  const dates=Object.keys(next.checks).sort()
  const issues=blocked?[]:mergeIssues(next)
  const original=savedRaw
  body.append(node('p','panel','Dosya · '+backupSummary(next)))
  if(dates.length)body.append(node('p','hint',longDate(parseDay(dates[0]))+' – '+longDate(parseDay(dates.at(-1)))))
  if(!blocked){
   body.append(node('p','panel','Cihaz · '+backupSummary(state)),node('p','hint',issues.length+' plan, işaret veya günlük çakışması. Diğer ortak alanlarda cihazdaki değer korunur.'))
   body.append(action('Kayıtları birleştir',()=>{
    if(original!==savedRaw)return toast('Kayıt değişti. Dosyayı yeniden seç.')
    if(issues.length)return reviewMerge(next,issues)
    closeSheet();restore(mergeBackup(next))
   },true))
  }
  body.append(action('Mevcut kayıtları değiştir',()=>{
   if(original!==savedRaw)return toast('Kayıt değişti. Dosyayı yeniden seç.')
   const page=panel('Kayıtları değiştir')
   page.append(node('p','hint','Bu cihazdaki kayıtların yerini seçtiğin dosya alacak. Yeni düzenlemelerin bu yedekte olmayabilir.'),action('Vazgeç',closeSheet),action('Yedeği geri yükle',()=>{if(original!==savedRaw)return toast('Kayıt değişti. Dosyayı yeniden seç.');closeSheet();restore(next)},true))
  }))
 }catch{toast('Geçerli bir Rutin yedeği seç.')}
}
function backupSummary(data){
 const notes=Object.values(data.daily).filter(entry=>entry.note).length
 const photos=Object.values(data.logs||{}).filter(log=>log.photo).length+Number(!!data.photo)
 return [data.habits.length+' alışkanlık',Object.keys(data.checks).length+' işaretli gün',notes+' not',photos+' fotoğraf'].join(' · ')
}
function mergeIssues(next){
 const issues=[]
 const incoming=new Map(next.habits.map(h=>[h.id,h]))
 const different=new Set()
 for(const h of state.habits){
  const other=incoming.get(h.id)
  if(!other||JSON.stringify(h)===JSON.stringify(other))continue
  different.add(h.id)
  const label=(v,data)=>{
   const count=Object.values(data.checks).filter(map=>map[h.id]).length
   const schedule={everyday:'Her gün',weekdays:'Hafta içi',weekends:'Hafta sonu',custom:v.weekdays?.map(i=>weekdays[i]).join(' '),flex:'Haftada '+v.weekly+' gün',once:'Bir kez',monthly:'Aylık',interval:v.interval+' günde bir'}
   return [v.name,schedule[v.days],v.slots?.join(' / ')||v.time,(v.target||1)+' '+(v.unit||'kez'),count+' kayıtlı gün'].join(' · ')
  }
  issues.push({kind:'habit',id:h.id,title:'Plan ve tüm geçmişi · '+h.name,left:label(h,state),right:label(other,next)})
 }
 for(const [date,values] of Object.entries(next.checks)){
  for(const [id,value] of Object.entries(values)){
   if(different.has(id)||state.checks[date]?.[id]==null)continue
   const local=state.checks[date][id]
   const h=incoming.get(id)
   if(!h)continue
   const v=versionFor(h,date)
   const slots=v.goalType==='slots'
   const first=slots?selectedSlots(h,date):null
   const second=slots?next.slotChecks?.[date]?.[id]??v.slots.slice(0,Number(value)):null
   const left=slots?first.join(', '):String(Number(local))
   const right=slots?second.join(', '):String(Number(value))
   if(left===right)continue
   const union=slots?v.slots.filter(slot=>first.includes(slot)||second.includes(slot)):null
   issues.push({kind:'check',date,id,title:date+' · '+v.name,left,right,union})
  }
 }
 for(const [date,entry] of Object.entries(next.daily)){
  for(const field of ['note','mood']){
   const local=state.daily[date]?.[field]
   if(local!=null&&entry[field]!=null&&entry[field]!==local)
    issues.push({kind:'daily',date,field,title:date+(field==='note'?' · Not':' · Ruh hali'),left:String(local),right:String(entry[field])})
  }
 }
 return issues
}
function reviewMerge(next,issues){
 const page=panel('Birleştirmeyi incele')
 page.append(node('p','hint','Plan farklıysa seçim o alışkanlığın tüm tarihçesini, işaretlerini ve hatırlatmalarını kapsar. Diğer çakışan alanlarda cihazdaki değer korunur.'))
 const source=savedRaw
 const choices=issues.map(issue=>{
  const options=[['local','Cihaz · '+issue.left],['file','Dosya · '+issue.right]]
  if(issue.union)options.push(['both','Birlikte · '+issue.union.join(', ')])
  return selectField(page,issue.title,options,'local')
 })
 page.append(action('Vazgeç',closeSheet),action('Seçimleri uygula',()=>{
  if(savedRaw!==source)return toast('Kayıt değişti. Dosyayı yeniden seç.')
  const result=mergeBackup(next)
  issues.forEach((issue,i)=>{
   const {id,date,kind,field,union}=issue
   const choice=choices[i].value
   const from=choice==='file'?next:state
   if(kind==='daily'){
    result.daily[date][field]=from.daily[date][field]
   }else if(kind==='habit'){
    result.habits[result.habits.findIndex(h=>h.id===id)]=from.habits.find(h=>h.id===id)
    for(const section of ['checks','slotChecks','moves','outcomes']){
     const target=result[section]??={}
     const dates=new Set([...Object.keys(target),...Object.keys(from[section]||{})])
     for(const key of dates){
      const map=target[key]??={}
      const value=from[section]?.[key]?.[id]
      if(value!=null)map[id]=value
      else delete map[id]
      if(!Object.keys(map).length)delete result[section][key]
     }
    }
    for(const section of ['reminders','supplements']){
     if(from[section]?.[id])result[section][id]=from[section][id]
     else delete result[section][id]
    }
   }else{
    result.checks[date][id]=choice==='both'?union.length:from.checks[date][id]
    const slots=choice==='both'?union:from.slotChecks?.[date]?.[id]
    if(slots)((result.slotChecks??={})[date]??={})[id]=slots
    else delete result.slotChecks?.[date]?.[id]
   }
  })
  closeSheet()
  restore(result)
 },true))
}
function mergeBackup(next){
 const merged=structuredClone(state)
 if(next.myPresets)merged.myPresets=Array.from(new Map([...next.myPresets,...(state.myPresets||[])].map(item=>[item.label,item])).values())
 for(const [day,entries] of Object.entries(next.slotChecks||{})){
  for(const [id,slots] of Object.entries(entries)){
   if(state.checks[day]?.[id]!=null)continue
   const dest=(merged.slotChecks??={})[day]??={}
   dest[id]=slots
  }
 }
 const known=new Set(merged.habits.map(h=>h.id))
 for(const h of next.habits)if(!known.has(h.id))merged.habits.push(h)
 for(const key of ['checks','daily','moves','outcomes','logs']){
  merged[key]??={}
  for(const [date,fields] of Object.entries(next[key]||{})){
   const prev=merged[key][date]
   merged[key][date]={...fields,...prev}
   if(key==='logs'&&fields.intake)merged[key][date].intake={...fields.intake,...prev?.intake}
  }
 }
 if(Array.isArray(next.focusHistory)){
  const combined=[...(merged.focusHistory||[]),...next.focusHistory]
  merged.focusHistory=Array.from(new Map(combined.map(x=>[x.at,x])).values()).sort((a,b)=>a.at-b.at)
 }
 for(const section of ['plans','closed','templates','supplements','reminders']){
  merged[section]={...next[section],...merged[section]}
 }
 for(const k of ['events','leave','purchases'])merged[k]=[...new Map([...(merged[k]||[]),...(next[k]||[])].map(e=>[JSON.stringify(e),e])).values()]
 merged.events.sort((a,b)=>a.at-b.at)
 for(const [date,log] of Object.entries(next.logs||{}))if(log.training)merged.logs[date].training=[...new Map([...log.training,...(state.logs?.[date]?.training||[])].map(t=>[t.id,t])).values()]
 if(!merged.photo&&next.photo)merged.photo=next.photo
 if(!merged.goal&&next.goal)merged.goal=next.goal
 if(!merged.name)merged.name=next.name
 merged.started=[state.started,next.started].sort()[0]
 return merged
}
function restore(next){
 const before=structuredClone(state)
 try{
  if(savedRaw&&nativeStore&&!nativeStore.preserve(savedRaw))return toast('Kurtarma kopyası oluşturulamadı. İşlem iptal edildi.')
  normalize(next)
  if(savedRaw&&!nativeStore){
   localStorage.setItem(key+'-before-restore',savedRaw)
   if(localStorage.getItem(key+'-before-restore')!==savedRaw)throw Error()
  }
 }catch{return toast('Önceki kayıt korunamadı. Geri yükleme iptal edildi.')}
 const wasBlocked=blocked,previousDay=selectedDay
 state=next;blocked=false;selectedDay=todayKey()
 migrateBrushing()
 const stored=wasBlocked&&nativeStore&&nativeStore.readState()==='ERROR'?save(true):persist()
 if(!stored){blocked=wasBlocked;selectedDay=previousDay;return}
 goToDay(selectedDay);renderProfile()
 if(!wasBlocked)offerUndo(before,'Yedek geri yüklendi.');else toast('Yedek geri yüklendi.')
}
$('#snapshots').onclick=()=>{
 try{
  const keys=snapshotKeys()
  if(localStorage.getItem(key+'-before-restore'))keys.unshift(key+'-before-restore')
  const label=id=>id.endsWith('-before-restore')?'Geri yükleme öncesi':id.slice(-10)
  if(!keys.length)return toast('Henüz yerel kopya yok.')
  const body=panel('Yerel kopyalar')
  for(const id of keys)body.append(action(label(id),()=>{
   try{
    const source=JSON.parse(legacyValue(id))
    const copy=normalize(source.data||source)
    if(!validDate(copy.started))copy.started=startOf(copy)
    const page=panel(label(id))
    page.append(node('p','hint',Object.keys(copy.checks).length+' işaretli gün. Geri yüklediğinde mevcut kayıtların yerini bu kopya alacak.'),action('Vazgeç',closeSheet),action('Bu kopyayı geri yükle',()=>{closeSheet();restore(copy)},true))
   }catch{toast('Yerel kopya okunamadı.')}
  }))
 }catch{toast('Yerel kopya okunamadı.')}
}
$('#exportCsv').onclick=()=>{
 const cell=v=>'"'+String(v??'').replace(/^[=+@\-]/,"'$&").replaceAll('"','""')+'"'
 const rows=[['Tarih','Alışkanlık','İlerleme','Tamamlandı','İşaretlenen vakitler','Plan başlangıcı','Hedef','Birim','Planlanan vakitler']]
 for(const [date,checks] of Object.entries(state.checks).sort()){
  for(const h of state.habits.filter(h=>checks[h.id])){
   const v=versionFor(h,date)
   const slots=v.goalType==='slots'?selectedSlots(h,date).join(', '):''
   rows.push([date,v.name,amount(h,date),checked(h,date)?'Evet':'Hayır',slots,v.from&&v.from!=='0001-01-01'?v.from:h.activeFrom||state.started,v.target||1,v.unit||'kez',v.slots?.join(', ')||v.time])
  }
 }
 exportFile('rutin-'+todayKey()+'.csv','text/csv','\uFEFF'+rows.map(r=>r.map(cell).join(';')).join('\r\n'))
}
let prefs={}
try{prefs=JSON.parse(read(key+'-prefs')||'{}')||{}}catch{}
for(const id of ['reach','compact','plainCover','largeText','doneLast']){
 const el=$('#'+id);el.checked=!!prefs[id]
 document.documentElement.classList.toggle(id,el.checked)
 el.onchange=()=>{
  prefs[id]=el.checked
  document.documentElement.classList.toggle(id,el.checked)
  try{localStorage.setItem(key+'-prefs',JSON.stringify(prefs))}catch{toast('Görünüm ayarı kaydedilemedi.')}
  render()
 }
}
let timer={phase:'work',due:0,remaining:25*60,minutes:25}
const running=()=>timer.due>0
function timerMinutes(){
 const input=$(timer.phase==='work'?'#focusMinutes':'#breakMinutes')
 return Math.max(+input.min,Math.min(+input.max,Math.floor(+input.value)||1))
}
function formatTimer(){
 const sec=running()?Math.max(0,Math.ceil((timer.due-Date.now())/1000)):timer.remaining
 $('#phase').textContent=timer.phase==='work'?'Çalışma':'Mola'
 $('#timeLeft').textContent=pad(Math.floor(sec/60))+':'+pad(sec%60)
 $('#focusStart').textContent=running()?'Duraklat':'Başlat'
 $('#focusMinutes').disabled=$('#breakMinutes').disabled=running()
}
function drawFocusHistory(){
 const list=$('#focusHistory');list.replaceChildren()
 for(const x of (state.focusHistory||[]).slice(-8).reverse()){
  list.append(node('p','hint',longDate(new Date(x.at))+' · '+x.minutes+' dk'))
 }
 if(!list.children.length)list.append(node('p','hint','Tamamlanan çalışma oturumları burada görünür.'))
}
function tick(){
 if(running()&&Date.now()>=timer.due){
  if(timer.phase==='work'){
   (state.focusHistory??=[]).push({at:timer.due,minutes:timer.minutes})

   const saved=persist()
   timer.phase='break'
   if(saved)toast('Çalışma tamamlandı. Molayı başlatabilirsin.')
   drawFocusHistory()
  }else{
   timer.phase='work'
   toast('Mola bitti.')
  }
  timer.minutes=timerMinutes();timer.remaining=timer.minutes*60;timer.due=0
 }
 formatTimer()
}
$('#focusOpen').onclick=()=>{
 closeSheet();drawFocusHistory();tick();openSheet('#focusOverlay')
}
$('#focusStart').onclick=()=>{
 if(running()){
  timer.remaining=Math.max(0,Math.ceil((timer.due-Date.now())/1000))
  timer.due=0
 }else{
  timer.due=Date.now()+timer.remaining*1000
 }
 tick()
}
$('#focusReset').onclick=()=>{
 timer={phase:'work',due:0,remaining:+$('#focusMinutes').value*60,minutes:+$('#focusMinutes').value}
 timer.minutes=timerMinutes();timer.remaining=timer.minutes*60;tick()
}
$('#focusMinutes').onchange=$('#breakMinutes').onchange=()=>{
 if(running())return
 timer.minutes=timerMinutes()
 timer.remaining=timer.minutes*60
 tick()
}
setInterval(tick,500)
let lastToday=todayKey()
function updateDay(){
 if(lastToday===todayKey())return
 if(selectedDay===lastToday)selectedDay=todayKey()
 lastToday=todayKey();updateAgenda();render()
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateDay()})
setInterval(updateDay,60000)
if(!blocked){
 try{localStorage.setItem(key+'-probe','1');localStorage.removeItem(key+'-probe')}catch{$('#warning').hidden=false}
}
const today=todayKey
const dateAfter=(k,n)=>dayKey(offset(parseDay(k),n))
const findHabit=id=>state.habits.find(h=>h.id===id)
const reasons=['Unuttum','Vaktim yetmedi','Bilerek pas geçtim','Plan değişti','Erteledim']
const record=(h,k)=>state.outcomes?.[k]?.[h.id]||{}
function transaction(change,message){
 const before=structuredClone(state)
 change()
 if(!persist()){closeSheet();return false}
 if($('#toolsOverlay').classList.contains('open'))closeSheet()
 render()
 offerUndo(before,message)
 return true
}
function panel(title){
 const body=$('#toolsBody')
 body.replaceChildren()
 $('#toolsTitle').textContent=title
 if(!$('#toolsOverlay').classList.contains('open')){
  if($('.overlay.open'))closeSheet()
  openSheet('#toolsOverlay')
 }
 body.parentElement.scrollTop=0
 return body
}
function action(text,fn,primary=false){
 return button(primary?'primary':'secondary',text,fn)
}
function selectField(parent,label,options,value){
 const box=node('label','field',label),input=node('select')
 for(const [id,title] of options)input.add(new Option(title,id))
 if(value!==undefined)input.value=value
 box.append(input);parent.append(box);return input
}
function field(parent,title,value=''){
 const label=node('label','field',title),input=node('input')
 input.value=value;input.maxLength=60;label.append(input);parent.append(label)
 return input
}
function pickHabits(body,items,ids){
 const box=node('div','group picks')
 body.append(box)
 for(const h of items){
  const line=node('label','row'),input=node('input')
  input.type='checkbox';input.value=h.id;input.checked=ids.includes(h.id)
  line.append(input,badge(h.emoji),h.name+(h.goalType==='slots'?' · '+h.slots.join(' / '):''));box.append(line)
 }
 return ()=>Array.from(box.querySelectorAll('input:checked'),el=>el.value)
}
function planEditor(k,mode='Yoğun gün',onboarding=false){
 const body=panel(onboarding?'İlk rutinini seç':longDate(parseDay(k)))
 const all=onboarding?state.habits:state.habits.filter(h=>state.moves?.[k]?.[h.id]??baseActive(h,parseDay(k)))
 const templates=state.templates||{}
 const names=[...new Set(['Yoğun gün','Seyahat','Kolay dönüş',...Object.keys(templates)])]
 const preset=selectField(body,'Plan',names.map(n=>[n,n]),mode)
 const title=field(body,'Plan adı',mode)
 const list=node('div');body.append(list)
 let get
 function populate(){
  list.replaceChildren()
  title.value=preset.value
  const current=state.plans?.[k]
  const ids=current?.name===preset.value?current.ids:templates[preset.value]||[]
  get=pickHabits(list,all,ids)
 }
 preset.onchange=populate;populate()
 if(onboarding){
  title.parentElement.hidden=preset.parentElement.hidden=true
  const welcome=node('div')
  welcome.id='intro'
  welcome.append(node('p','','Diş bakımı, hareket ve uyku ile başla veya aşağıdan kendi rutinini seç.'))
  welcome.append(action('3 alışkanlıkla başla',()=>transaction(()=>{
   state.habits=all.filter(h=>['brush-am','gym','sleep'].includes(h.id))
   state.started=today()
  },'İlk rutinin hazır.'),true),action('Yedekten başla',()=>$('#importFile').click()))
  body.prepend(welcome)
  body.append(action('Seçtiklerimle başla',()=>get().length?transaction(()=>{
   const ids=get()
   state.habits=all.filter(h=>ids.includes(h.id))
   state.started=today()
  },'Başlangıç planın hazır.'):toast('En az bir alışkanlık seç.'),true),action('Tümünü kullan',closeSheet))
  return
 }
 body.append(node('p','hint','Bu seçim yalnızca seçtiğin günü değiştirir. İşaretlediğin kayıtlar görünür kalır.'))
 body.append(action('Planı uygula',()=>{
  const ids=get(),name=title.value.trim()
  if(!name||name in Object.prototype||!ids.length)return toast('Bir plan adı ve en az bir alışkanlık seç.')
  transaction(()=>{
   ;(state.templates??={})[name]=ids
   ;(state.plans??={})[k]={name,ids}
  },'Plan uygulandı.')
 },true),action('Normal plana dön',()=>transaction(()=>{delete state.plans?.[k]},'Normal plan açıldı.')))
}
function outcome(h,patch){
 transaction(()=>{
  const map=(state.outcomes??={})[selectedDay]??={}
  map[h.id]={...record(h,selectedDay),...patch}
 },'Gün kaydı güncellendi.')
}
$('#manageQuick').onclick=()=>{
 const body=panel('Alışkanlıkları yönet')
 for(const h of state.habits.filter(x=>!x.activeTo)){
  const row=node('section','manage-habit')
  row.append(node('strong','',h.name))
  const buttons=node('div','field-buttons')
  buttons.append(action('Düzenle',()=>{closeSheet();openForm(h)}),action(state.reminders?.[h.id]?'Bildirim saatleri':'Bildirim ekle',()=>reminders(h)),action('Diğer işlemler',()=>habitMenu(h)))
  row.append(buttons)
  body.append(row)
 }
 body.append(action('Arşivi aç',()=>{closeSheet();openProfile();$('#archiveList').scrollIntoView()}))
}
function migrateBrushing(){
 const am=findHabit('brush-am'),pm=findHabit('brush-pm')
 if(!am||am.activeTo||pm?.activeTo||am.goalType==='slots'&&!pm)return false
 if(am.versions?.some(v=>v.from>today()))return false
 if(am.goalType&&am.goalType!=='check'&&am.goalType!=='slots')return false
 if(pm&&(pm.activeFrom>today()||pm.goalType&&pm.goalType!=='check'||pm.versions?.some(v=>v.from>today())))return false
 const k=today()
 const marked=am.goalType==='slots'?[...selectedSlots(am,k)]:checked(am,k)?['Sabah']:[]
 if(pm&&checked(pm,k)&&!marked.includes('Akşam'))marked.push('Akşam')
 const {id,activeFrom,activeTo,pauses,versions,...previous}=am
 am.versions=versions?.filter(v=>v.from<k)||[]
 if(!am.versions.length)am.versions.push({...previous,from:'0001-01-01'})
 const next={...previous,...brushing,dayRules:null}
 am.versions.push({...next,from:k})
 Object.assign(am,next)
 const morning=state.reminders?.[am.id],evening=state.reminders?.[pm?.id]
 const bySlot={...morning?.bySlot}
 if(morning&&!morning.bySlot)bySlot.Sabah=morning
 if(evening)bySlot.Akşam=evening
 if(Object.keys(bySlot).length)state.reminders[am.id]={week:'',weekend:'',start:'00:00',end:'23:59',bySlot}
 if(pm){
  pm.activeTo=dateAfter(k,-1)
  pm.combinedInto=am.id
  for(const [date,plan] of Object.entries(state.plans||{})){
   if(date>=k&&plan.ids.includes(pm.id))plan.ids=[...new Set(plan.ids.map(id=>id===pm.id?am.id:id))]
  }
 }
 const map=state.checks[k]||{}
 if(pm)delete map[pm.id]
 if(marked.length)state.checks[k]={...map,[am.id]:marked.length}
 setSlots(am,k,marked)
 return true
}
function overdueTasks(){
 const tasks=[]
 for(const h of state.habits.filter(h=>!h.activeTo)){
  const dates=new Set([h.activeFrom,h.intervalStart,...(h.versions||[]).map(v=>v.intervalStart)])
  for(const [date,map] of Object.entries(state.moves||{}))if(map[h.id])dates.add(date)
  for(const k of dates)if(k&&k<today()&&versionFor(h,k).days==='once'&&activeToday(h,parseDay(k))&&!checked(h,k))tasks.push({h,k})
 }
 return tasks.sort((a,b)=>a.k.localeCompare(b.k))
}
function overduePanel(){
 const body=panel('Geciken görevler')
 const tasks=overdueTasks()
 const choices=tasks.map(({h,k})=>{
  const label=node('label','row',k+' · '+versionFor(h,k).name)
  const check=node('input')
  check.type='checkbox'
  check.disabled=!!amount(h,k)
  label.append(check);body.append(label)
  if(check.disabled)body.append(action('Kısmi kaydı aç',()=>{closeSheet();goToDay(k)}))
  return check
 })
 const date=inputFor(body,'Yeni tarih','date',today())
 date.min=today()
 function apply(move){
  const list=tasks.filter((task,i)=>choices[i].checked)
  if(!list.length)return toast('Görev seç.')
  const dest=date.value
  if(move&&(!validDate(dest)||dest<today()||list.some(({h})=>versionFor(h,dest).days!=='once'||activeToday(h,parseDay(dest))||state.leave?.some(x=>x.ids.includes(h.id)&&x.from<=dest&&dest<=x.until)||h.pauses?.some(x=>x.from<=dest&&dest<x.until))))return toast('Seçilen görevler için uygun bir tarih seç.')
  transaction(()=>{
   state.moves??={}
   for(const {h,k} of list){
    ;(state.moves[k]??={})[h.id]=false
    if(move){
     ;(state.moves[dest]??={})[h.id]=true
     const plan=state.plans?.[dest]
     if(plan&&!plan.ids.includes(h.id))plan.ids.push(h.id)
    }
   }
  },move?'Görevler taşındı.':'Görevler atlandı.')
 }
 body.append(action('Seçilenleri taşı',()=>apply(true),true),action('Seçilenleri atla',()=>apply(false)))
}
function postponeOnce(h){
 const source=selectedDay
 const page=panel('Görevi ertele')
 const field=inputFor(page,'Yeni tarih','date',dateAfter(today(),1))
 field.min=dateAfter(today(),1)
 page.append(node('p','hint',versionFor(h,source).name+' · '+longDate(parseDay(source))),action('Yeni tarihe taşı',()=>{
  const dest=field.value
  if(!validDate(dest)||dest<=today()||!activeToday(h,parseDay(source))||amount(h,source))return toast('Tarihi veya kaydı kontrol et.')
  if(h.activeTo||versionFor(h,dest).days!=='once'||activeToday(h,parseDay(dest))||state.leave?.some(x=>x.ids.includes(h.id)&&x.from<=dest&&dest<=x.until)||h.pauses?.some(x=>x.from<=dest&&dest<x.until))return toast('Bu tarih uygun değil.')
  transaction(()=>{
   state.moves??={}
   ;(state.moves[source]??={})[h.id]=false
   ;(state.moves[dest]??={})[h.id]=true
   const plan=state.plans?.[dest]
   if(plan&&!plan.ids.includes(h.id))plan.ids.push(h.id)
  },'Görev taşındı · '+longDate(parseDay(dest)))
 },true))
}
function habitMenu(h){
 const v=versionFor(h,selectedDay),body=panel(v.name)
 body.append(node('p','hint',longDate(parseDay(selectedDay))))
 if(!h.activeTo)body.append(action('Düzenle ve yeniden planla',()=>{closeSheet();openForm(h)},true),action('Listeden sil · geçmişi koru',()=>{editing=h;$('#deleteHabit').click()}))
 if(!h.activeTo)body.append(action('Hatırlatma saatleri',()=>reminders(h)))
 if(!h.activeTo&&v.days==='once'&&!amount(h)&&activeToday(h,parseDay(selectedDay)))body.append(action('Görevi ertele',()=>postponeOnce(h)))
 body.append(action('Şablon olarak kaydet',()=>savePreset(h)))
 if(supplement(h)&&checked(h)){
  const item=state.logs?.[selectedDay]?.intake?.[h.id]||''
  const time=inputFor(body,'Gerçek alınma saati','time',item)
  body.append(action('Alınma saatini kaydet',()=>transaction(()=>{
   const log=(state.logs??={})[selectedDay]??={}
   ;(log.intake??={})[h.id]=time.value
  },'Alınma saati kaydedildi.')))
 }
 if(!checked(h)){
  body.append(node('h3','','Aksama sebebi'))
  const choices=node('div','choices')
  for(const reason of reasons){
   const b=action(reason,()=>outcome(h,{reason:record(h,selectedDay).reason===reason?'':reason,alternative:''}))
   pressed(b,record(h,selectedDay).reason===reason);choices.append(b)
  }
  body.append(choices,action('Sebebi temizle',()=>outcome(h,{reason:''})))
  if(h.fallback)body.append(action('B planı · '+h.fallback,()=>outcome(h,{alternative:h.fallback,reason:''}),true))
  if(record(h,selectedDay).alternative)body.append(action('B planı işaretini kaldır',()=>outcome(h,{alternative:''})))
 }
 body.append(action('B planı ve bağlantı',()=>configureHabit(h)),action('İki haftalık deneme',()=>trialPanel(h)),action('Değişim geçmişi',()=>historyPanel(h)),action('Haftalık kart oluştur',()=>shareCard(h)))
}
function configureHabit(h){
 const body=panel('B planı ve bağlantı')
 const alt=field(body,'Kısa alternatif',h.fallback||'')
 alt.placeholder='Örn. 5 sayfa oku'
 const trigger=selectField(body,'Bu alışkanlıktan sonra öner',[['','Bağlantı yok'],...state.habits.filter(x=>x!==h&&!x.activeTo).map(x=>[x.id,x.name])],h.trigger||'')
 body.append(action('Kaydet',()=>transaction(()=>{h.fallback=alt.value.trim();h.trigger=trigger.value},'Tercihler kaydedildi.'),true))
}
function trialPanel(h){
 const body=panel('İki haftalık deneme')
 body.append(node('h3','',h.name))
 const trial=h.trials?.at(-1)
 if(trial){
  for(const [start,time] of [[trial.start,trial.old],[dateAfter(trial.start,7),trial.next]]){
   const days=Array.from({length:7},(_,i)=>dateAfter(start,i)).filter(k=>k<=today()&&activeToday(h,parseDay(k)))
   if(days.length<4)body.append(node('p','hint',time+' için dört planlı günden az veri var. Sonucu temkinli yorumla.'))
   body.append(node('p','panel',format(parseDay(start))+' – '+format(parseDay(dateAfter(start,6)))+' · '+time+' · '+days.filter(k=>checked(h,k)).length+' / '+days.length+' gün'))
  }
  if(!trial.decision){
   if(today()>=dateAfter(trial.start,14)){
    for(const time of [trial.next,trial.old])body.append(action(time+' ile devam et',()=>transaction(()=>{
     trial.decision=time
     trial.decidedAt=today()
     const {id,activeFrom,activeTo,pauses,versions,trials,...previous}=h
     h.versions??=[{...previous,from:'0001-01-01'}]
     const settings={...baseVersion(h,today()),time,from:today()}
     h.versions=h.versions.filter(v=>v.from<today())
     h.versions.push(settings);h.time=time
    },'Deneme tamamlandı.')))
   }else body.append(node('p','hint',longDate(parseDay(dateAfter(trial.start,14)))+' tarihinde iki dönemi değerlendirip saatini seçebilirsin.'))
   return
  }
  body.append(node('p','hint','Seçimin · '+trial.decision))
  if(trial.decision!==trial.old&&!h.versions?.some(v=>v.from>today()))body.append(action('Eski vakte dön · '+trial.old,()=>transaction(()=>{
   const from=dateAfter(today(),1)
   const version={...baseVersion(h,today()),from,time:trial.old}
   h.versions.push(version)
   trial.decision=trial.old
   trial.decidedAt=today()
   h.time=trial.old
  },'Eski vakit yarından itibaren geçerli.')))
 }
 const old=versionFor(h,today()).time
 const next=selectField(body,'İkinci hafta',periods.filter(t=>t!==old).map(t=>[t,t]))
 body.append(node('p','hint','Yarın başlar. İlk 7 gün '+old.toLocaleLowerCase('tr-TR')+', sonraki 7 gün seçtiğin zaman dilimi uygulanır. Yalnız planlı günler sayılır.'))
 body.append(action('Denemeyi başlat',()=>transaction(()=>{
  ;(h.trials??=[]).push({start:dateAfter(today(),1),old,next:next.value})
 },'Deneme planlandı.'),true))
}
function historyPanel(h){
 const body=panel('Değişim geçmişi')
 for(const v of [...(h.versions||[h])].reverse()){
  const start=v.from&&v.from!=='0001-01-01'?v.from:h.activeFrom||state.started
  const days={flex:'Haftada '+v.weekly+' gün · serbest',monthly:'Aylık',everyday:'Her gün',weekdays:'Hafta içi',weekends:'Hafta sonu',custom:v.weekdays?.map(n=>weekdays[n]).join(', '),interval:v.interval+' günde bir',once:'Bir kez'}
  const timing=v.goalType==='slots'?v.slots.join(' / '):v.time
  body.append(node('p','panel',longDate(parseDay(start))+' · '+v.name+' · '+timing+' · '+days[v.days]+' · '+(v.target||1)+' '+(v.unit||'kez')))
 }
 for(const t of h.trials||[])body.append(node('p','hint',t.start+' · '+t.old+' → '+t.next))
}
function weekAhead(){
 const body=panel('Önümüzdeki 7 gün')
 for(let i=1;i<=7;i++){
  const d=offset(localDay(),i),day=info(d)
  const box=node('details','panel')
  box.append(node('summary','',format(d,{weekday:'short',day:'numeric',month:'long'})+' · '+day.total+' alışkanlık'))
  for(const h of day.habits)box.append(action(h.name+' · Taşı',()=>{
   const page=panel(h.name)
   const destination=selectField(page,'Taşınacak gün',Array.from({length:14},(_,j)=>offset(localDay(),j+1)).filter(x=>{
    const k=dayKey(x),v=versionFor(h,k)
    return k!==day.k&&!state.leave?.some(l=>k>=l.from&&k<=l.until&&l.ids.includes(h.id))&&!activeToday(h,x)&&(!h.activeFrom||k>=h.activeFrom)&&(!h.activeTo||k<=h.activeTo)&&(!v.ends||k<=v.ends)&&!h.pauses?.some(p=>k>=p.from&&k<p.until)
   }).map(x=>[dayKey(x),longDate(x)]))
   if(!destination.options.length)return page.append(node('p','hint','Önümüzdeki 14 günde bu alışkanlık için boş gün yok.'))
   page.append(action('Bu tekrarı taşı',()=>transaction(()=>{
    const plan=state.plans?.[destination.value]
    if(plan&&!plan.ids.includes(h.id))plan.ids.push(h.id)
    state.moves??={}
    ;(state.moves[day.k]??={})[h.id]=false
    ;(state.moves[destination.value]??={})[h.id]=true
   },'Plan taşındı.'),true))
  }))
  box.append(action('Gün planını seç',()=>planEditor(day.k)))
  body.append(box)
 }
}
function review(){
 const body=panel('Gün özeti')
 const day=info(parseDay(selectedDay))
 body.append(node('p','hint',longDate(day.d)+' · '+day.count+' / '+day.total+' tamamlandı'))
 for(const h of [...day.habits,...day.flex]){
  const r=record(h,day.k)
  const status=checked(h)?'Tamamlandı':r.alternative?'B planı':r.reason|| (amount(h)?'Kısmen':'Boş')
  const row=node('div','spread')
  row.append(action(versionFor(h,day.k).name+' · '+status,()=>habitMenu(h)),button('icon','İşareti değiştir',()=>{toggle(h);review()},icon(checked(h)?'check':'plus')))
  body.append(row)
 }
 const closed=state.closed?.[selectedDay]
 body.append(action(closed?'Günü yeniden aç':'Günü kapat',()=>transaction(()=>{
  ;(state.closed??={})[selectedDay]=!closed
 },closed?'Gün açıldı.':'Gün özeti kaydedildi.'),true))
}
function summaryDetails(days){
 const body=panel('Dönemin kayıtları')
 const byReason=new Map()
 let alt=0,main=0
 const rows=[]
 for(const day of [...days].reverse()){
  const entries=[]
  for(const h of day.habits){
   const r=record(h,day.k)
   if(checked(h,day.k))main++
   else if(r.alternative){alt++;entries.push('B planı · '+r.alternative)}
   else if(r.reason){
    byReason.set(r.reason,(byReason.get(r.reason)||0)+1)
    entries.push(versionFor(h,day.k).name+' · '+r.reason)
   }
  }
  rows.push(action(format(day.d)+' · '+day.count+'/'+day.total+' '+entries.join(' • '),()=>{
   closeSheet();goToDay(day.k);review()
  }))
 }
 body.append(node('p','panel','Asıl hedef '+main+' · B planı '+alt))
 for(const [reason,n] of byReason)body.append(node('p','hint',reason+' · '+n))
 body.append(...rows)
}
function shareCard(h){
 const body=panel('Haftalık kart')
 const days=Array.from({length:7},(_,i)=>offset(localDay(),i-6))
 const canvas=node('canvas')
 canvas.width=960;canvas.height=540
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#17181a';ctx.fillRect(0,0,960,540)
 ctx.fillStyle='#ff925b';ctx.font='bold 34px Manrope, sans-serif'
 ctx.fillText('rutin',60,75)
 ctx.fillStyle='#fff';ctx.font='bold 46px Manrope, sans-serif'
 ctx.fillText(h.name,60,162,835)
 ctx.font='30px Manrope, sans-serif'
 ctx.fillText(format(days[0])+' – '+longDate(days[6]),60,220)
 days.forEach((d,i)=>{
  const k=dayKey(d),done=checked(h,k),planned=k>=state.started&&activeToday(h,d)
  ctx.fillStyle=done?'#ff925b':'#34363b';ctx.fillRect(60+i*122,280,104,96)
  ctx.fillStyle=done?'#161616':'#fff';ctx.fillText(done?'✓':planned?'○':'–',98+i*122,341)
  ctx.fillStyle='#ddd';ctx.fillText(weekdays[d.getDay()],78+i*122,425)
 })
 ctx.font='24px Manrope, sans-serif';ctx.fillText('✓ Tamamlandı     ○ Eksik     – Plan yok',60,497)
 body.append(canvas,action('Görseli kaydet',()=>{
  const data=canvas.toDataURL()
  if(window.RutinAndroid?.saveImage)window.RutinAndroid.saveImage(data.split(',')[1])
  else{
   const a=node('a');a.href=data;a.download='rutin-'+today()+'.png';a.click()
  }
 },true))
}
function planBar(day,justDone){
 const strip=$('#planBar')
 strip.replaceChildren(action(state.plans?.[day.k]?.name||'Gün planı',()=>planEditor(day.k,state.plans?.[day.k]?.name)),action('7 gün',weekAhead),action(state.closed?.[day.k]?'Gün kapandı':'Gün özeti',review))
 const cues=$('#cues');cues.replaceChildren()
 if(day.k===today()){
  const low=state.habits.filter(h=>!h.activeTo&&supplement(h)&&(stockLeft(h)<=5||supplement(h).expiry&&supplement(h).expiry<=dateAfter(today(),7)))
  if(low.length)cues.append(action('Stok veya tarih kontrolü · '+low.map(h=>h.name).join(', '),stockList))
 }
 const next=[...day.habits,...day.flex.filter(h=>!weekGoal(h,day.k).complete)].find(h=>h.trigger===justDone&&!checked(h))
 if(next&&justDone)cues.append(action('Sırada · '+next.name,()=>toggle(next)))
 if(day.k===today()&&!state.plans?.[day.k]){
  const prior=Array.from({length:14},(_,i)=>info(offset(localDay(),-i-1))).filter(d=>d.k>=state.started&&d.count)
  if(prior.length>=5&&day.total-day.count>Math.ceil(prior.reduce((n,x)=>n+x.count,0)/prior.length*1.5))cues.append(action('Bugün normalden yoğun · Planı sadeleştir',()=>planEditor(day.k)))
 }
 const last=Object.keys(state.checks).filter(k=>k<today()).sort().at(-1)
 if(day.k===today()&&last&&dateAfter(last,3)<=today()&&!day.count&&!state.plans?.[day.k]&&state.dismissed!==day.k){
  cues.append(action('Bir veya iki alışkanlıkla geri dön',()=>planEditor(day.k,'Kolay dönüş')),action('Geç',()=>{state.dismissed=day.k;persist();render()}))
 }
 for(const h of state.habits){
  const trial=h.trials?.at(-1)
  if(trial&&!trial.decision&&today()>=dateAfter(trial.start,14))cues.append(action(h.name+' · Denemeyi değerlendir',()=>trialPanel(h)))
 }
}

const encodeBytes=buf=>{
 const bytes=new Uint8Array(buf),parts=[]
 for(let i=0;i<bytes.length;i+=16384)parts.push(String.fromCharCode(...bytes.subarray(i,i+16384)))
 return btoa(parts.join(''))
}
const decodeBytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0))
async function protect(password,source,open=false){
 const enc=new TextEncoder()
 const secret=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey'])
 const salt=open?decodeBytes(source.salt):crypto.getRandomValues(new Uint8Array(16))
 const iv=open?decodeBytes(source.iv):crypto.getRandomValues(new Uint8Array(12))
 const aes=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},secret,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 if(open)return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv},aes,decodeBytes(source.payload))))
 return JSON.stringify({format:'rutin-locked-v1',salt:encodeBytes(salt),iv:encodeBytes(iv),payload:encodeBytes(await crypto.subtle.encrypt({name:'AES-GCM',iv},aes,enc.encode(source)))})
}
function passwordDialog(open){
 return new Promise(resolve=>{
  const dlg=node('dialog'),form=node('form')
  dlg.append(form);document.body.append(dlg)
  form.append(node('h3','',open?'Yedeği aç':'Parolalı yedek'),node('p','hint','Parolan cihazda tutulmaz. Unutursan bu dosyayı açamazsın.'))
  const pass=field(form,'Parola'),again=open?null:field(form,'Parolayı tekrar gir')
  for(const input of [pass,again].filter(Boolean)){
   input.type='password';input.required=true;input.maxLength=256
   input.autocomplete=open?'current-password':'new-password'
   if(!open)input.minLength=12
  }
  const msg=node('p','hint',open?'':'En az 12 karakter kullan.')
  const submit=node('button','primary','Devam et');submit.type='submit'
  form.append(msg,submit,action('Vazgeç',()=>dlg.close()))
  form.onsubmit=e=>{e.preventDefault();if(again&&again.value!==pass.value){msg.textContent='Parolalar eşleşmiyor.';return}dlg.close('ok')}
  dlg.onclose=()=>{resolve(dlg.returnValue==='ok'?pass.value:null);dlg.remove()}
  dlg.showModal()
 })
}
async function readBackup(file){
 const value=JSON.parse(await file.text())
 if(value.format!=='rutin-locked-v1')return value
 const pass=await passwordDialog(true)
 if(!pass)throw Error()
 return protect(pass,value,true)
}
$('#privateCopy').onclick=async()=>{
 if(blocked)return toast('Önce geçerli kaydı aç.')
 const pass=await passwordDialog(false)
 if(!pass)return
 try{
  const raw=pack(JSON.stringify(state)),encrypted=await protect(pass,raw)
  if(JSON.stringify(await protect(pass,JSON.parse(encrypted),true))!==raw)throw Error()
  exportFile('Rutin-kilitli-'+Date.now()+'.json','application/json',encrypted)
 }catch{toast('Parolalı dosya oluşturulamadı.')}
}
if(nativeStore){
 $('#folderCopy').hidden=false
 $('#folderCopy').onclick=async()=>{
  if(nativeStore.enabled()){nativeStore.stopFolder();copyStatus()}
  else if(!blocked){
   const pass=await passwordDialog(false)
   if(!pass)return
   try{
    if(!await setFolderKey(pass))throw Error()
    nativeStore.chooseFolder()
   }catch{toast('Şifreli klasör ayarlanamadı. Parolalı yedek indir.')}
  }
 }
 $('#nativeHistory').hidden=false
 $('#nativeHistory').onclick=()=>{
  const body=panel('Cihaz kopyaları')
  body.append(node('p','hint','Son 30 kayıt günü. Uygulama kaldırılırsa bunlar da silinir.'))
  for(const id of JSON.parse(nativeStore.copies()))body.append(action(id,()=>{
   try{
    const raw=nativeStore.copy(id),copy=normalize(JSON.parse(raw))
    body.append(action('Kurtarma dosyasını indir',()=>exportFile('Rutin-'+id,'application/json',pack(raw))))
    if(confirm(id.slice(0,10)+' tarihli kopya mevcut kayıtların yerini alsın mı?')){closeSheet();restore(copy)}
   }catch{toast('Kopya doğrulanamadı.')}
  }))
 }
}

function inputFor(body,label,type,value=''){
 const e=field(body,label,value)
 e.type=type
 if(type==='number'){e.min=0;e.step='any'}
 return e
}
function hubRow(title,detail,onClick){
 const row=button('hub-row',title+' · '+detail,onClick)
 row.replaceChildren(node('strong','',title),node('small','',detail))
 return row
}
function showTask(h){
 closeSheet()
 $('#categoryFilter').value=''
 goToDay(today())
 const row=$$('.habit').find(el=>el.dataset.id===h.id)
 if(!row)return
 const group=row.closest('.group')
 if(group?.hidden)group.previousElementSibling?.querySelector('button')?.click()
 row.tabIndex=-1
 row.focus({preventScroll:true})
 row.scrollIntoView({block:'center'})
}
function muteUntil(id){
 return Math.max(state.muted?.['*']||0,state.muted?.[id]||0)
}
function mutePicker(body,id){
 const end=state.muted?.[id]||0
 const active=end>Date.now()
 const box=node('details')
 const title=id==='*'?'Tüm bildirimler':'Bu alışkanlık'
 box.append(node('summary','',title+(active?' · Sessiz · '+new Date(end).toLocaleString('tr-TR'):' · Sessize al')))
 function change(value){
  transaction(()=>{
   state.muted??={}
   if(value)state.muted[id]=value
   else delete state.muted[id]
  },value?'Bu süredeki hatırlatmalar atlanacak.':'Sessiz süre kaldırıldı.')
 }
 if(active)box.append(action('Sessize almayı kaldır',()=>change(0)))
 for(const hours of [1,4,24])box.append(action(hours+' saat',()=>change(Date.now()+hours*3600000)))
 box.append(action('Gün sonuna kadar',()=>{
  const next=offset(localDay(),1)
  next.setHours(rollover,0,0,0)
  change(next.getTime())
 }))
 body.append(box)
}
function snoozePicker(body){
 const box=node('details')
 box.append(node('summary','','Bildirim erteleme süreleri'))
 const choices=[5,15,30,60].map(n=>[String(n),n+' dakika'])
 const short=selectField(box,'İlk erteleme düğmesi',choices,String(state.snoozeMinutes?.[0]||5))
 const long=selectField(box,'İkinci erteleme düğmesi',choices,String(state.snoozeMinutes?.[1]||30))
 box.append(action('Erteleme sürelerini kaydet',()=>{
  if(short.value===long.value)return toast('İki farklı süre seç.')
  transaction(()=>{state.snoozeMinutes=[+short.value,+long.value]},'Erteleme süreleri kaydedildi.')
 },true))
 body.append(box)
}
function quietHoursPicker(body){
 const box=node('details')
 box.append(node('summary','','Her gün sessiz saatler'))
 const plan=state.quietHours||{}
 const start=inputFor(box,'Başlangıç','time',plan.start||'22:00')
 const end=inputFor(box,'Bitiş','time',plan.end||'07:00')
 box.append(node('p','hint','Bu aralıkta planlanan bildirimler atlanır. Ertesi gün normal saatler devam eder.'))
 box.append(action('Sessiz saatleri kaydet',()=>{
  if(!start.value||!end.value||start.value===end.value)return toast('İki farklı saat seç.')
  transaction(()=>{state.quietHours={start:start.value,end:end.value}},'Sessiz saatler kaydedildi.')
 },true))
 if(state.quietHours)box.append(action('Sessiz saatleri kapat',()=>transaction(()=>delete state.quietHours,'Sessiz saatler kaldırıldı.')))
 body.append(box)
}
function alarmLog(){
 const body=panel('Bildirim geçmişi')
 const events=JSON.parse(nativeStore?.alarmHistory?.()||'[]').reverse()
 body.append(node('p','hint','Son 100 işlem bu cihazda saklanır. Android’e iletilen bir bildirimin okunup okunmadığı bilinmez.'))
 if(!events.length)body.append(node('p','hint','Henüz kayıt yok.'))
 for(const event of events){
  const [id,slot]=event.key.slice(11).split('~')
  const h=findHabit(id)
  const title=h&&!prefs.quiet?[versionFor(h,event.key.slice(0,10)).name,slot].filter(Boolean).join(' · '):'Rutin'
  const card=node('div','panel')
  card.append(node('strong','',title),node('p','hint',new Date(event.at).toLocaleString('tr-TR')+' · '+event.status))
  if(event.planned)card.append(node('p','hint','Planlanan · '+new Date(event.planned).toLocaleString('tr-TR')))
  body.append(card)
 }
 if(events.length)body.append(action('Geçmişi temizle',()=>{
  if(confirm('Bu cihazdaki bildirim geçmişi silinsin mi?')){nativeStore.clearAlarmHistory();alarmLog()}
 }))
 body.append(action('Bildirimlere dön',()=>taskCenter()))
}
function diagnoseAlarms(){
 const body=panel('Bildirim kontrolü')
 const day=today()
 if(nativeStore?.exactAllowed){
  const settings=node('details')
  settings.id='alarmSettings'
  body.append(settings)
  refreshAlarmSettings()
  settings.open=true
  if(!nativeStore.notifications())body.append(node('p','hint','Bildirim izni veya Rutin kanalı kapalı.'))
  if(!nativeStore.exactAllowed())body.append(node('p','hint','Kesin alarm izni kapalı. Saatler gecikebilir.'))
  if(!nativeStore.batteryFree())body.append(node('p','hint','Pil optimizasyonu etkin. Arka plan çalışmasını sınırlayabilir.'))
 }else body.append(node('p','hint','Bu tarayıcı yalnızca planı gösterir.'))
 const agenda=JSON.parse(buildAgenda())
 const alarms=Object.entries(agenda.alarms)
 const delayed=JSON.parse(nativeStore?.snoozed?.()||'{}')
 for(const h of state.habits.filter(h=>!h.activeTo)){
  const v=versionFor(h,day)
  const times=state.reminders?.[h.id]
  const slots=v.goalType==='slots'&&times?.bySlot?v.slots:[null]
  for(const slot of slots){
   const suffix='-'+h.id+(slot?'~'+slot:'')
   const plan=slot?times.bySlot[slot]:times
   const clock=plan?.[[0,6].includes(localDay().getDay())?'weekend':'week']
   let reason
   if(!plan)reason='Saat ayarlanmamış'
   else if(!activeToday(h,localDay()))reason='Bugün planda yok veya ara verilmiş'
   else if(checked(h,day)||slot&&selectedSlots(h,day).includes(slot))reason='Tamamlandı'
   else if(v.days==='flex'&&weekGoal(h,day).complete)reason='Haftalık hedef tamamlandı'
   else if(!clock)reason='Bugün için saat seçilmemiş'
   else if(delayed[day+suffix])reason='Ertelendi'
   else if(muteUntil(h.id)>Date.now())reason='Sessiz süre · '+new Date(muteUntil(h.id)).toLocaleString('tr-TR')
   else reason=clock+(agenda.alarms[day+suffix]?' · Bugün planlandı':' · Saat geçti veya gün sınırı dışında')
   const next=alarms.find(([key])=>key.slice(10)===suffix)
   const at=delayed[day+suffix]||next?.[1].at
   if(at)reason+=' · Sıradaki '+new Date(at).toLocaleString('tr-TR')
   body.append(hubRow([v.name,slot].filter(Boolean).join(' · '),reason,()=>reminders(h)))
  }
 }
 body.append(action('Bildirimlere dön',()=>taskCenter()))
}
function countdown(body,upcoming){
 if(!upcoming.length)return
 const box=node('div','panel')
 const label=node('strong')
 const detail=node('p','hint')
 box.append(label,detail)
 body.append(box)
 const entries=upcoming.map(([,item])=>item)
 function tick(){
  if(!box.isConnected||!$('#toolsOverlay').classList.contains('open'))return
  const now=Date.now()
  const first=entries.find(item=>item.at>now)
  if(!first){box.hidden=true;return}
  const seconds=Math.ceil((first.at-now)/1000)
  const group=entries.filter(item=>Math.floor(item.at/60000)===Math.floor(first.at/60000))
  label.textContent='Sonraki plan · '+[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(pad).join(':')
  detail.textContent=group.length>1?group.length+' hatırlatma · '+group.map(item=>item.name).join(', '):first.name
  setTimeout(tick,1000)
 }
 tick()
}
function taskCenter(section='Bildirimler',kind='Tümü'){
 const body=panel('Rutin merkezi')
 const tabs=node('div','segment hub-tabs')
 for(const name of ['Görevler','Bildirimler','Güvenlik']){
  const tab=button('',name,()=>taskCenter(name))
  pressed(tab,section===name)
  tabs.append(tab)
 }
 body.append(tabs)
 if(section==='Güvenlik'){
  body.append(action('Kayıt ve yedek durumunu incele',securityPage,true),
   action('Parolalı yedek indir',()=>$('#privateCopy').click()),
   action('Yedek dosyasını kontrol et',()=>{closeSheet();openProfile();$('#verifyCopy').click()}))
  if(nativeStore?.locked)body.append(action(nativeStore.locked()?'Uygulama kilidini kapat':'Uygulama kilidini aç',()=>{closeSheet();openProfile();$('#lock').click()}))
  const label=node('label','row','Bildirim ve widget’ta görev adlarını gizle')
  const box=node('input')
  box.type='checkbox'
  box.checked=!!prefs.quiet
  box.onchange=()=>{
   const next={...prefs,quiet:box.checked}
   try{localStorage.setItem(key+'-prefs',JSON.stringify(next))}
   catch{box.checked=!!prefs.quiet;return toast('Ayar kaydedilemedi.')}
   prefs=next
   updateAgenda()
  }
  label.append(box)
  body.append(label)
  return
 }
 const day=info(localDay())
 if(section==='Görevler'){
  const late=overdueTasks().length
  if(late)body.append(action('Geciken görevler · '+late,overduePanel))
  const filters=node('div','segment hub-tabs')
  for(const name of ['Tümü','Tek sefer','Rutin']){
   const tab=button('',name,()=>taskCenter('Görevler',name))
   pressed(tab,kind===name)
   filters.append(tab)
  }
  body.append(filters)
  const remaining=[...day.habits,...day.flex.filter(h=>!weekGoal(h,day.k).complete)].filter(h=>{
   const once=versionFor(h,day.k).days==='once'
   return !checked(h,day.k)&&(kind==='Tümü'||(kind==='Tek sefer')===once)
  })
  body.append(node('h3','','Bugün · '+remaining.length+' görev kaldı'))
  for(const h of remaining){
   const v=versionFor(h,day.k)
   const details=[]
   if(v.goalType==='slots')details.push(v.slots.filter(slot=>!selectedSlots(h,day.k).includes(slot)).join(' · '))
   else details.push(v.time)
   if(v.target>1)details.push(amount(h,day.k)+' / '+v.target+' '+(v.unit||'adet'))
   if(v.days==='flex')details.push('Bu hafta '+weekGoal(h,day.k).done+' / '+v.weekly+' gün')
   body.append(hubRow(v.name,details.join(' · '),()=>showTask(h)))
  }
  body.append(action('Günlük araçlar',dailyTools),action('Alışkanlıkları düzenle',()=>$('#manageQuick').click()))
  return
 }
 body.append(action('Bildirim ekle',()=>{
  const picker=panel('Alışkanlık seç')
  for(const h of state.habits.filter(h=>!h.activeTo)){
   picker.append(hubRow(h.name,state.reminders?.[h.id]?'Saatleri düzenle':'Saat ekle',()=>reminders(h)))
  }
  picker.append(action('Yeni alışkanlık',()=>{
   closeSheet()
   $('#addBtn').click()
   $('#setReminder').checked=true
  }),action('Bildirimlere dön',()=>taskCenter()))
 },true))
 if(nativeStore?.exactAllowed){
  const settings=node('details')
  settings.id='alarmSettings'
  body.append(settings)
  refreshAlarmSettings()
  settings.open=!nativeStore.notifications()||!nativeStore.exactAllowed()
  body.append(action('Bildirim testi',()=>nativeStore.notifications()?nativeStore.testAlert():nativeStore.allowNotifications()))
 }else body.append(node('p','hint','Bildirimler Android uygulamasında çalışır.'))
 const plan=JSON.parse(buildAgenda())
 const alarms=plan.alarms
 const delays=JSON.parse(nativeStore?.snoozed?.()||'{}')
 for(const [key,at] of Object.entries(delays)){
  if(!plan.pending.includes(key))continue
  const [id,slot]=key.slice(11).split('~')
  const h=findHabit(id)
  if(h)alarms[key]={at,name:[versionFor(h,day.k).name,slot].filter(Boolean).join(' · '),delayed:true}
 }
 const upcoming=Object.entries(alarms).sort((a,b)=>a[1].at-b[1].at)
 countdown(body,upcoming)
 mutePicker(body,'*')
 quietHoursPicker(body)
 snoozePicker(body)
 const tools=node('div','field-buttons')
 tools.append(action('Bildirim kontrolü',diagnoseAlarms))
 if(nativeStore?.alarmHistory)tools.append(action('Bildirim geçmişi',alarmLog))
 body.append(tools)
 const seen=new Set()
 body.append(node('h3','','Sıradaki hatırlatmalar'))
 for(const [key,item] of upcoming){
  const task=key.slice(11)
  const h=findHabit(task.split('~')[0])
  if(!h||seen.has(task))continue
  seen.add(task)
  const when=new Date(item.at).toLocaleString('tr-TR',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
  body.append(hubRow(item.name,item.delayed?'Ertelendi · '+when:when,()=>reminders(h)))
 }
 if(!seen.size)body.append(node('p','hint','Önümüzdeki 31 gün için planlanmış bildirim yok.'))
 const others=state.habits.filter(h=>!h.activeTo&&![...seen].some(task=>task.split('~')[0]===h.id))
 if(others.length)body.append(node('h3','','Diğer alışkanlıklar'))
 for(const h of others)body.append(hubRow(h.name,state.reminders?.[h.id]?'Saatleri gözden geçir':'Saat ekle',()=>reminders(h)))
}
$('#taskCenter').onclick=$('#profileTasks').onclick=()=>taskCenter()
for(const [id,symbol] of Object.entries({profileTasks:'bell',design:'sun',security:'lock',compare:'chart',monthlyReport:'calendar',longReport:'clock'})){
 $('#'+id).insertAdjacentHTML('afterbegin',icon(symbol))
}
function dailyTools(){
 const body=panel('Günlük araçlar')
 body.append(node('p','hint',longDate(parseDay(selectedDay))),
 action('Kalem notu',sketch),action('Takviyeler ve stok',stockList),action('Antrenman defteri',training),
 action('Ölçümler ve günlük yaşam',measurements),action('İzin ve tatil',vacation),
 action('Toplu işaretleme',batch),action('İşaretleme geçmişi',changes),action('Rutinleri sırala',sortHabits))
}
$('#dailyTools').onclick=dailyTools
function changes(){
 const body=panel('İşaretleme geçmişi')
 const rows=(state.events||[]).filter(x=>x.day===selectedDay).reverse()
 body.append(node('p','hint',longDate(parseDay(selectedDay))+' · Bu sürümden itibaren kaydedilir.'))
 for(const e of rows)body.append(node('p','panel',e.name+' · '+e.before+' → '+e.after+' · '+new Date(e.at).toLocaleString('tr-TR')))
}
function sortHabits(){
 const body=panel('Rutinleri sırala')
 const items=state.habits.slice()
 const box=node('div','group')
 function move(i,j){
  if(j<0||j>=items.length)return
  items.splice(j,0,items.splice(i,1)[0]);draw()
 }
 function draw(){
  box.replaceChildren()
  items.forEach((h,i)=>{
   const row=node('div','spread')
   row.draggable=true
   row.ondragstart=e=>e.dataTransfer.setData('text/plain',String(i))
   row.ondragover=e=>e.preventDefault()
   row.ondrop=e=>{e.preventDefault();const n=Number(e.dataTransfer.getData('text/plain'));if(items[n])move(n,i)}
   row.append(node('span','',h.name),button('icon',h.name+' yukarı',()=>move(i,i-1),'↑'),button('icon',h.name+' aşağı',()=>move(i,i+1),'↓'));box.append(row)
  })
 }
 draw();body.append(node('p','hint','Her zaman dilimindeki sıralamayı düzenle.'),box,action('Sırayı kaydet',()=>transaction(()=>state.habits=items,'Sıra güncellendi.'),true))
}
function vacation(){
 const body=panel('İzin ve tatil')
 const reason=selectField(body,'İzin türü',['Tatil','Hastalık','Seyahat','Dinlenme'].map(x=>[x,x]))
 const start=inputFor(body,'Başlangıç','date',selectedDay),end=inputFor(body,'Son gün','date',selectedDay)
 const list=state.habits.filter(h=>!h.activeTo)
 const ids=pickHabits(body,list,list.map(h=>h.id))
 body.append(action('İzin ekle',()=>{
  if(!validDate(start.value)||!validDate(end.value)||end.value<start.value||!ids().length)return toast('Tarihleri ve seçimi kontrol et.')
  transaction(()=>{(state.leave??=[]).push({from:start.value,until:end.value,ids:ids(),reason:reason.value})},'İzin eklendi. Mevcut işaretler korundu.')
 },true))
 for(const item of state.leave||[])body.append(action(item.reason+' · '+item.from+' – '+item.until+' · Kaldır',()=>transaction(()=>state.leave=state.leave.filter(x=>x!==item),'İzin kaldırıldı.')))
}
function supplement(h){return state.supplements?.[h.id]||null}
function stockList(){
 const body=panel('Takviyeler ve stok')
 body.append(node('p','hint','Stok, kaydettiğin porsiyon sayısıdır. Her tamamlanan gün bir porsiyon düşer.'))
 const options=state.habits.filter(h=>!h.activeTo)
 for(const h of options.filter(h=>supplement(h)||['creatine','omega','vit-d','magnesium'].includes(h.id))){
  const s=supplement(h)
  const left=s?stockLeft(h):null
  body.append(action(h.name+' · '+(s?left+' porsiyon'+(left<=5?' · Azaldı':'')+(s.expiry&&s.expiry<=today()?' · Tarihi kontrol et':''):'Ayarla'),()=>stockForm(h)))
 }
 if(options.length){
  const id=selectField(body,'Diğer alışkanlık',options.map(h=>[h.id,h.name]))
  body.append(action('Takviye olarak ayarla',()=>stockForm(findHabit(id.value))))
 }
}
function stockLeft(h){
 const s=supplement(h)
 return Math.max(0,s.count+s.initial-Object.keys(state.checks).filter(k=>k>=s.from&&checked(h,k)).length)
}
function stockForm(h){
 const body=panel(h.name),s=supplement(h)||{}
 const brand=field(body,'Marka ve ürün',s.brand),portion=field(body,'Porsiyon ve birim',s.portion)
 const time=inputFor(body,'Planlanan saat','time',s.time),expiry=inputFor(body,'Son kullanma tarihi','date',s.expiry)
 const count=inputFor(body,'Şu an kalan porsiyon','number',s.from?stockLeft(h):'')
 if(s.from){
  let n=stockLeft(h),end
  for(let i=0;n>0&&i<730;i++){
   const k=dateAfter(today(),i)
   if(activeToday(h,parseDay(k))&&!checked(h,k)&&!--n)end=k
  }
  if(end)body.append(node('p','hint','Planına göre son porsiyon · '+longDate(parseDay(end))))
 }
 body.append(action('Stoku kaydet',()=>{
  if(!count.value||!Number.isSafeInteger(+count.value)||+count.value<0)return toast('Kalan porsiyonu tam sayı olarak gir.')
  transaction(()=>{(state.supplements??={})[h.id]={brand:brand.value,portion:portion.value,time:time.value,expiry:expiry.value,count:+count.value,from:today(),initial:Number(checked(h,today()))}},'Stok kaydedildi.')
 },true))
 if(s.from)body.append(action('Kutu ve satın alma geçmişi',()=>purchase(h)))
 if(s.from)body.append(action('Stok takibini kapat',()=>transaction(()=>delete state.supplements[h.id],'Stok takibi kapatıldı.')))
}
function purchase(h){
 const body=panel(h.name),s=supplement(h)
 const units=inputFor(body,'Eklenen porsiyon','number'),cost=inputFor(body,'Ödenen tutar','number'),currency=selectField(body,'Para birimi',[['EUR','EUR'],['TRY','TRY']])
 const product=field(body,'Ürün',s.brand||h.name),barcode=field(body,'Barkod numarası')
 const expiry=inputFor(body,'Son kullanma tarihi','date',s.expiry)
 body.append(action('Kutuyu stoka ekle',()=>{
  if(!Number.isSafeInteger(+units.value)||+units.value<=0||!cost.value||+cost.value<0)return toast('Porsiyonu ve tutarı kontrol et.')
  transaction(()=>{
   const row={id:crypto.randomUUID(),date:today(),units:+units.value,cost:+cost.value,currency:currency.value,product:product.value,barcode:barcode.value,expiry:expiry.value,habit:h.id}
   ;(state.purchases??=[]).push(row)
   s.count=stockLeft(h)+row.units;s.from=today();s.initial=Number(checked(h,today()))
  },'Kutu eklendi.')
 },true))
 const months=new Map()
 for(const x of (state.purchases||[]).slice().reverse()){
  if(x.habit!==h.id)continue
  const month=x.date.slice(0,7)+' · '+x.currency
  months.set(month,(months.get(month)||0)+x.cost)
  body.append(node('p','panel',[x.date,x.product,x.units+' porsiyon',x.cost+' '+x.currency,x.barcode,x.expiry].filter(Boolean).join(' · ')))
 }
 for(const [k,n] of months)body.append(node('p','hint',k+' '+n.toFixed(2)))
}
function training(){
 const body=panel('Antrenman defteri')
 body.append(node('p','hint',longDate(parseDay(selectedDay))))
 const name=field(body,'Hareket'),group=field(body,'Kas grubu')
 const sets=inputFor(body,'Set','number'),reps=inputFor(body,'Tekrar','number'),weight=inputFor(body,'Ağırlık (kg)','number',0)
 body.append(action('Hareket ekle',()=>{
  if(!name.value.trim()||![sets,reps].every(x=>Number.isInteger(+x.value)&&+x.value>0)||!weight.value||+weight.value<0)return toast('Hareketi, setleri ve ağırlığı kontrol et.')
  transaction(()=>{const log=(state.logs??={})[selectedDay]??={};(log.training??=[]).push({id:crypto.randomUUID(),name:name.value.trim(),group:group.value,sets:+sets.value,reps:+reps.value,kg:+weight.value})},'Antrenman kaydedildi.')
 },true))
 let volume=0
 const muscles=new Map()
 const minutes=inputFor(body,'Antrenman süresi (dk)','number',state.logs?.[selectedDay]?.duration??'')
 body.append(action('Süreyi kaydet',()=>{
  if(!minutes.value||+minutes.value<0||+minutes.value>1440)return toast('Süreyi kontrol et.')
  transaction(()=>{((state.logs??={})[selectedDay]??={}).duration=+minutes.value},'Süre kaydedildi.')
 }))
 const records=new Map()
 const repeat=node('div','choices')
 const recent=new Map()
 for(const k of Object.keys(state.logs||{}).filter(k=>k<selectedDay).sort().reverse())for(const t of state.logs[k].training||[])if(!recent.has(t.name))recent.set(t.name,t)
 const templates={Push:['Bench press','Shoulder press','Triceps extension'],Pull:['Row','Lat pulldown','Biceps curl'],Legs:['Squat','Leg curl','Calf raise']}
 const program=selectField(body,'Hareket kütüphanesi',['Son hareketler',...Object.keys(templates)].map(k=>[k,k]))
 program.onchange=()=>{
  repeat.replaceChildren()
  for(const key of templates[program.value]||Array.from(recent.keys()).slice(0,12)){
   const t=recent.get(key)
   repeat.append(action(key+(t?' · '+t.kg+' kg':''),()=>{
    name.value=key;group.value=t?.group||program.value;sets.value=t?.sets||1;reps.value=t?.reps||'';weight.value=t?.kg||0
   }))
  }
 }
 program.onchange();body.append(repeat)
 const duration=selectField(body,'Dinlenme süresi',[30,45,60,90,120,180].map(n=>[n,n+' saniye']),90)
 const rest=action('Dinlenmeyi başlat',()=>{
  const due=Date.now()+Number(duration.value)*1000
  rest.disabled=true
  const interval=setInterval(()=>{
   const left=Math.ceil((due-Date.now())/1000)
   if(!rest.isConnected||left<=0){clearInterval(interval);rest.disabled=false;rest.textContent='Dinlenmeyi başlat';if(rest.isConnected)toast('Dinlenme tamamlandı.')}
   else rest.textContent='Dinlenme · '+left+' sn'
  },500)
 })
 body.append(rest)
 for(const [k,log] of Object.entries(state.logs||{}))for(const t of log.training||[]){
  records.set(t.name,Math.max(records.get(t.name)||0,t.kg))
  if(k<=selectedDay&&k>dateAfter(selectedDay,-7)){volume+=t.kg*t.sets*t.reps;const g=t.group||"Diğer";muscles.set(g,(muscles.get(g)||0)+t.sets)}
  if(k===selectedDay)body.append(action(t.name+' · '+t.sets+' × '+t.reps+' · '+t.kg+' kg · Kaldır',()=>transaction(()=>log.training=log.training.filter(x=>x!==t),'Hareket kaldırıldı.')))
 }
 body.append(node('h3','','Son 7 gün · '+volume.toLocaleString('tr-TR')+' kg'),node('p','hint','Set × tekrar × ağırlık'))
 for(const [k,v] of muscles)body.append(node("p","hint",k+" · "+v+" set"))
 for(const [k,v] of records)body.append(node('p','hint',k+' · En yüksek '+v+' kg'))
}
const measures={kg:'Kilo (kg)',waist:'Bel (cm)',arm:'Kol (cm)',chest:'Göğüs (cm)',fat:'Yağ (%)',water:'Su (ml)',sleep:'Uyku (saat)',energy:'Enerji (1–10)',steps:'Adım',reading:'Okuma (dk)',screen:'Ekran (dk)'}
function healthInfo(){
 const body=panel('Sağlık verilerinin kullanımı')
 body.append(node('p','hint','İzin verirsen yalnız seçtiğin günün adım sayısı veya uyku süresi Health Connect üzerinden okunur. Ölçümleri kaydettiğinde yerel geçmişine ve yedeklerine eklenir. Uygulama adımlarını bir sunucuya göndermez. İzni Android ayarlarında geri alabilirsin.'))
}
function showSleep(day,n){
 if(selectedDay!==day||!$('#sleepValue'))return
 if(n==null)return toast('Uyku verisi alınamadı. İzin ve kaynağı kontrol et.')
 $('#sleepValue').value=Math.round(n/36000)/100
 toast('Uyku süresini kaydetmeden önce kontrol et.')
}
function showSteps(day,n){
 const input=$('#stepValue')
 if(!input||selectedDay!==day)return
 if(n==null)return toast('Adım verisi alınamadı. İzni ve veri kaynağını kontrol et.')
 input.value=n;toast('Adım sayısı getirildi. Kaydetmeden önce kontrol et.')
}
function measurements(){
 const body=panel('Ölçümler')
 body.append(node('p','hint',longDate(parseDay(selectedDay))))
 const log=state.logs?.[selectedDay]||{}
 const inputs=Object.entries(measures).map(([k,label])=>[k,inputFor(body,label,'number',log[k]??'')])
 inputs.find(([k])=>k==='steps')[1].id='stepValue'
 if(nativeStore?.healthAvailable?.()){
  const sleep=inputs.find(([k])=>k==='sleep')[1]
  sleep.id='sleepValue'
  sleep.parentElement.after(action('Health Connect’ten uyku süresini getir',()=>nativeStore.readSteps(selectedDay,rollover,true)))
  const label=$('#stepValue').parentElement
  label.after(node('p','hint','İzin verirsen Health Connect’ten bu günün toplam adım sayısı okunur. Kaydedersen yerel geçmişine ve yedeklerine eklenir.'),action('Health Connect’ten adım getir',()=>nativeStore.readSteps(selectedDay,rollover,false)))
 }
 body.append(action('Ölçümleri kaydet',()=>{
  for(const [k,e] of inputs)if(e.validity.badInput||e.value&&(+e.value<(k==='energy'?1:0)||+e.value>({energy:10,fat:100,sleep:24,screen:1440,reading:1440}[k]||1000000)))return toast(measures[k]+' değerini kontrol et.')
  transaction(()=>{
   for(const [k,e] of inputs)if(e.value)log[k]=+e.value;else delete log[k]
   ;(state.logs??={})[selectedDay]=log
  },'Ölçümler kaydedildi.')
 },true))
 photoControl(body,false)
 const photos=Object.keys(state.logs||{}).filter(k=>state.logs[k].photo).sort().reverse()
 if(photos.length>1)body.append(action('Fotoğrafları karşılaştır',()=>{
  const page=panel('Gelişim karşılaştırması')
  const grid=node('div','field-buttons');page.append(grid)
  for(const initial of [photos.at(-1),photos[0]]){
   const side=node('div');side.style.minWidth='0';grid.append(side)
   const date=selectField(side,'Tarih',photos.map(k=>[k,k]),initial)
   const img=node('img');img.style.width='100%';side.append(img)
   date.onchange=()=>{img.src=state.logs[date.value].photo;img.alt=date.value}
   date.onchange()
  }
 }))
 const metric=selectField(body,'Geçmiş',Object.entries(measures))
 const rows=node('div');body.append(rows)
 metric.onchange=()=>{
  rows.replaceChildren()
  const dates=Object.keys(state.logs||{}).filter(k=>state.logs[k][metric.value]!=null).sort().reverse()
  const max=dates.reduce((m,k)=>Math.max(m,state.logs[k][metric.value]),1)
  for(const k of dates){
   const value=state.logs[k][metric.value],bar=node('progress');bar.max=max;bar.value=value
   rows.append(node('p','hint',longDate(parseDay(k))+' · '+value),bar)
  }
 }
 metric.onchange()
}
function applyDesign(){
 const root=document.documentElement
 for(const name of ['oled','still','minimal'])root.classList.toggle(name,!!prefs[name])
 root.dataset.tone=prefs.tone||'warm'
 order.splice(0,7,...(prefs.sunday?[0,1,2,3,4,5,6]:[1,2,3,4,5,6,0]))
}
$('#design').onclick=()=>{
 const body=panel('Görünüm ve düzen')
 const language=selectField(body,'Menü dili · Language · Sprache',[['tr','Türkçe'],['en','English (beta)'],['de','Deutsch (Beta)']],prefs.language||'tr')
 const tone=selectField(body,'Vurgu rengi',[['warm','Gün batımı'],['sea','Deniz'],['leaf','Adaçayı'],['iris','İris']],prefs.tone||'warm')
 const boundary=selectField(body,'Yeni gün başlangıcı',Array.from({length:7},(_,i)=>[String(i),pad(i)+':00']),String(rollover))
 const settings={quiet:'Bildirim ve widget’ta görev adlarını gizle',hideDone:'Açılışta yalnız kalanları göster',oled:'AMOLED siyahı (koyu temada)',still:'Hareketleri azalt',minimal:'Sade ana ekran',touch:'İşaretlerken titreşim',sunday:'Haftayı pazar başlat'}
 const toggles=Object.keys(settings).map(k=>{
  const label=node('label','row',settings[k]),input=node('input')
  input.type='checkbox';input.checked=!!prefs[k];label.append(input);body.append(label)
  return [k,input]
 })
 body.append(action('Düzeni kaydet',()=>{
  const next={...prefs,tone:tone.value,language:language.value}
  for(const [k,input] of toggles)next[k]=input.checked
  try{localStorage.setItem(key+'-prefs',JSON.stringify(next));localStorage.setItem(key+'-rollover',boundary.value);rollover=+boundary.value;updateDay();if(selectedDay>today())selectedDay=today()}catch{return toast('Ayar kaydedilemedi.')}
  if((prefs.language||'tr')!==next.language){location.reload();return}
  prefs=next;applyDesign();updateAgenda();closeSheet();render()
 },true))
}
applyDesign()
if(prefs.hideDone)filter="open"
function gestures(el,h){
 let start,hold,ignore=false
 el.style.touchAction='pan-y'
 el.onpointerdown=e=>{
  if(!e.isPrimary)return
  ignore=false;start=[e.clientX,e.clientY]
  hold=setTimeout(()=>{ignore=true;start=null;habitMenu(h)},600)
 }
 el.onpointermove=e=>{if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>9)clearTimeout(hold)}
 el.onpointercancel=el.onpointerleave=()=>{clearTimeout(hold);start=null}
 el.onpointerup=e=>{
  clearTimeout(hold)
  if(start&&e.clientX-start[0]>75&&Math.abs(e.clientY-start[1])<35){
   ignore=true;if(!checked(h))toggle(h)
  }else if(start&&start[0]-e.clientX>75&&Math.abs(e.clientY-start[1])<35){
   ignore=true
   if(!h.activeTo&&versionFor(h,selectedDay).days==='once'&&!amount(h))postponeOnce(h)
   else habitMenu(h)
  }
  start=null
 }
 el.onclick=()=>{if(!ignore)toggle(h);ignore=false}
}
$('#monthlyReport').onclick=monthlyReview
$('#longReport').onclick=()=>{
 const body=panel('Geçmişe bakış')
 const years=[]
 for(let y=new Date().getFullYear();y>=+state.started.slice(0,4);y--)years.push([String(y),String(y)])
 const span=selectField(body,'Dönem',[['all','Tüm zamanlar'],...years])
 const box=node('div');body.append(box)
 span.onchange=()=>{
  const dates=[]
  for(let d=parseDay(state.started);dayKey(d)<=today();d=offset(d,1))if(span.value==='all'||d.getFullYear()===+span.value)dates.push(info(d))
  const total=dates.reduce((s,d)=>s+d.total,0),count=dates.reduce((s,d)=>s+d.count,0)
  box.replaceChildren(node('h3','',count+' / '+total+' tamamlandı'),node('p','hint',dates.filter(d=>d.count).length+' aktif gün'))
  const months=new Map()
  for(const d of dates){
   const key=d.k.slice(0,7),m=months.get(key)||[0,0]
   m[0]+=d.count;m[1]+=d.total;months.set(key,m)
  }
  for(const [k,m] of [...months].reverse()){
   const bar=node('progress');bar.max=m[1]||1;bar.value=m[0]
   box.append(node('p','hint',format(parseDay(k+'-01'),{month:'long',year:'numeric'})+' · '+m.join(' / ')),bar)
  }
  box.append(node('h3','','Seriler ve geri dönüş'))
  let pair=null
  for(const [index,h] of state.habits.entries()){
   const days=dates.filter(d=>d.habits.includes(h))
   if(!days.length)continue
   let best=0,n=0,gap=0,gaps=[],done=0
   for(const d of days){
    if(checked(h,d.k)){if(gap)gaps.push(gap);gap=0;best=Math.max(best,++n);done++}
    else{if(done)gap++;n=0}
   }
   const avg=gaps.length?(gaps.reduce((s,n)=>s+n,0)/gaps.length).toFixed(1):null
   box.append(node('p','panel',h.name+' · '+done+'/'+days.length+' · En uzun seri '+best+(avg?' · Dönüşten önce ortalama '+avg+' planlı gün kaçtı.':'')))
   if(days.length>=7&&done/days.length<.5)box.append(action('Daha kolay bir B planı seç',()=>configureHabit(h)))
   for(const other of state.habits.slice(index+1)){
    const both=days.filter(d=>checked(h,d.k)&&checked(other,d.k)).length
    if(both>=(pair?.both||3))pair={both,h,other}
   }
  }
  if(pair)box.append(node('p','hint',pair.h.name+' ve '+pair.other.name+' aynı gün '+pair.both+' kez tamamlandı.'))
 }
 span.onchange()
}

// @include notifications.js
function refreshAlarmSettings(){
 const box=$('#alarmSettings')
 if(!box||!nativeStore)return
 const enabled=nativeStore.notifications()
 const exact=nativeStore.exactAllowed()
 const free=nativeStore.batteryFree()
 const status=!enabled?'Bildirimler kapalı':exact?'Kesin alarm açık':'Yaklaşık saatler'
 box.replaceChildren(node('summary','',status+' · Android ayarları'))
 box.append(action(enabled?'Bildirim ayarları':'Bildirimlere izin ver',()=>nativeStore.allowNotifications()))
 if(!exact)box.append(action('Alarmlara ve hatırlatıcılara izin ver',()=>nativeStore.alarmSettings('exact'),true))
 box.append(node('p','hint',free?'Pil optimizasyonu muafiyeti etkin.':'Gecikme yaşıyorsan uygulama bilgilerinde Pil → Kısıtlanmamış seçeneğini kontrol et.'))
 box.append(action('Uygulama bilgilerini aç',()=>nativeStore.alarmSettings('battery')))
}
function reminders(h){
 const body=panel('Bildirim · '+h.name)
 const s=state.reminders?.[h.id]||{}
 mutePicker(body,h.id)
 if(nativeStore){
  const settings=node('details')
  settings.id='alarmSettings'
  body.append(settings)
  refreshAlarmSettings()
  settings.open=!nativeStore.notifications()||!nativeStore.exactAllowed()
 }else body.append(node('p','hint','Planı kaydedebilirsin. Bildirimler yalnız Android paketinde çalışır.'))
 if(h.goalType==='slots'){
  const inputs={}
  body.append(node('p','hint','Bildirim istemediğin saatleri boş bırak. İşaretlediğin vakit için o gün bildirim gelmez.'))
  for(const slot of h.slots){
   const plan=s.bySlot?.[slot]||(!s.bySlot&&slot===h.slots[0]?s:{})
   body.append(node('h3','',slot))
   const line=node('div','slot-times')
   body.append(line)
   const week=inputFor(line,'Hafta içi','time',plan.week)
   const weekend=inputFor(line,'Hafta sonu','time',plan.weekend)
   inputs[slot]={week,weekend}
  }
  body.append(action('Hafta içi saatlerini hafta sonuna kopyala',()=>{
   for(const pair of Object.values(inputs))pair.weekend.value=pair.week.value
  }),action('Hatırlatmayı kaydet',()=>{
   const bySlot={}
   for(const [slot,pair] of Object.entries(inputs)){
    if(pair.week.value||pair.weekend.value)bySlot[slot]={week:pair.week.value,weekend:pair.weekend.value,start:'00:00',end:'23:59'}
   }
   if(!Object.keys(bySlot).length)return toast('Bir saat seç veya hatırlatmayı kaldır.')
   transaction(()=>{
    ;(state.reminders??={})[h.id]={week:'',weekend:'',start:'00:00',end:'23:59',bySlot}
   },'Vakit hatırlatmaları kaydedildi.')
  },true),action('Hatırlatmayı kaldır',()=>transaction(()=>delete state.reminders?.[h.id],'Hatırlatma kaldırıldı.')))
  return
 }
 const week=inputFor(body,'Hafta içi','time',s.week),weekend=inputFor(body,'Hafta sonu','time',s.weekend)
 const start=inputFor(body,'En erken','time',s.start||'07:00'),end=inputFor(body,'En geç','time',s.end||'22:00')
 body.append(action('Hatırlatmayı kaydet',()=>{
  if(!start.value||!end.value||start.value>end.value||![week,weekend].some(x=>x.value)||[week,weekend].some(x=>x.value&&(x.value<start.value||x.value>end.value)))return toast('En az bir saat seç ve saat aralığını kontrol et.')
  transaction(()=>{(state.reminders??={})[h.id]={week:week.value,weekend:weekend.value,start:start.value,end:end.value}},'Hatırlatma planı kaydedildi.')
 },true),action('Hatırlatmayı kaldır',()=>transaction(()=>delete state.reminders?.[h.id],'Hatırlatma kaldırıldı.')))
}

async function localPhoto(file,size){
 if(!file||!file.type.startsWith('image/'))throw Error()
 const bitmap=await createImageBitmap(file)
 const canvas=node('canvas')
 const scale=Math.min(1,size/Math.max(bitmap.width,bitmap.height))
 canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale))
 canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height)
 bitmap.close()
 return canvas.toDataURL('image/jpeg',.72)
}
function profilePhoto(){
 const input=node('input')
 input.type='file';input.accept='image/*';input.hidden=true
 const choose=()=>{input.value='';input.click()}
 const avatar=$('#profileAvatar')
 avatar.onclick=choose
 avatar.setAttribute('aria-label',state.photo?'Profil fotoğrafını değiştir':'Profil fotoğrafı ekle')
 const savePhoto=photo=>{
  const before=structuredClone(state)
  if(photo)state.photo=photo
  else delete state.photo
  if(persist()){
   render();renderProfile()
   offerUndo(before,photo?'Profil fotoğrafı kaydedildi.':'Profil fotoğrafı kaldırıldı.')
  }
 }
 const line=$('#photoLine')
 line.append(input,action(state.photo?'Fotoğrafı değiştir':'Fotoğraf ekle',choose))
 if(state.photo)line.append(action('Kaldır',()=>{
  if(confirm('Profil fotoğrafını kaldırmak istiyor musun?'))savePhoto(null)
 }))
 input.onchange=async()=>{
  const file=input.files[0]
  if(!file)return
  try{
   const bitmap=await createImageBitmap(file)
   if(!input.isConnected||!$('#profileOverlay').classList.contains('open')){bitmap.close();return}
   const dialog=$('#cropDialog'),canvas=$('#cropCanvas'),zoom=$('#cropZoom')
   const ctx=canvas.getContext('2d')
   const size=canvas.width
   let x=0,y=0,drag=null
   zoom.value=1
   function draw(){
    const scale=size/Math.min(bitmap.width,bitmap.height)*Number(zoom.value)
    const w=bitmap.width*scale,h=bitmap.height*scale
    x=Math.max((size-w)/2,Math.min((w-size)/2,x))
    y=Math.max((size-h)/2,Math.min((h-size)/2,y))
    ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size)
    ctx.drawImage(bitmap,(size-w)/2+x,(size-h)/2+y,w,h)
   }
   canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId)
    drag={x:e.clientX,y:e.clientY}
   }
   canvas.onpointermove=e=>{
    if(!drag||!canvas.hasPointerCapture(e.pointerId))return
    const ratio=size/canvas.clientWidth
    x+=(e.clientX-drag.x)*ratio;y+=(e.clientY-drag.y)*ratio
    drag={x:e.clientX,y:e.clientY};draw()
   }
   canvas.onlostpointercapture=()=>{drag=null}
   canvas.onkeydown=e=>{
    const delta={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key]
    if(delta){e.preventDefault();x+=delta[0];y+=delta[1];draw()}
   }
   zoom.oninput=draw
   $('#cropReset').onclick=()=>{x=y=0;zoom.value=1;draw()}
   $('#cropSave').onclick=()=>{
    const photo=canvas.toDataURL('image/jpeg',.88)
    if(!nativeStore&&savedRaw.length-(state.photo?.length||0)+photo.length>850000)return toast('Fotoğraf için yeterli alan yok.')
    dialog.close();savePhoto(photo)
   }
   dialog.onclose=()=>{bitmap.close();ctx.clearRect(0,0,size,size);zoom.oninput=null;canvas.onpointermove=null;canvas.onkeydown=null;$('#cropReset').onclick=null;$('#cropSave').onclick=null}
   draw();dialog.showModal()
  }catch{toast('Fotoğraf açılamadı. Başka bir görsel seç.')}
 }
}
function photoControl(parent,profile){
 const day=selectedDay,src=profile?state.photo:state.logs?.[day]?.photo
 const box=node('details','panel')
 box.append(node('summary','',profile?'Profil fotoğrafı':'Gelişim fotoğrafı'))
 const file=node('input');file.type='file';file.accept='image/*';file.hidden=true
 if(src){
  const img=node('img');img.src=src;img.alt=profile?'Profil':day
  img.style.cssText='display:block;width:100%;max-height:300px;object-fit:contain;margin:12px auto;border-radius:12px'
  box.append(img)
 }
 const edit=data=>{
  const before=structuredClone(state)
  const target=profile?state:((state.logs??={})[day]??={})
  if(data)target.photo=data;else delete target.photo
  if(persist()){
   render()
   if(profile)renderProfile()
   else{closeSheet();goToDay(day)}
   offerUndo(before,data?'Fotoğraf kaydedildi.':'Fotoğraf kaldırıldı. Eski yedeklerde bulunabilir.')
  }
 }
 file.onchange=async()=>{
  try{
   const photo=await localPhoto(file.files[0],profile?180:640)
   if(!file.isConnected||selectedDay!==day)return
   if(!nativeStore&&JSON.stringify(state).length+photo.length>850000)return toast('Tarayıcı alanını korumak için fotoğraf eklenmedi.')
   edit(photo)
  }catch{toast('Fotoğraf işlenemedi.')}
 }
 box.append(node('p','hint','Küçültülmüş kopya yedeklerine de girer. Klasör yedeği parolalıdır. Düz JSON ve CSV şifresizdir.'),file,action(src?'Değiştir':'Fotoğraf seç',()=>file.click()))
 if(src)box.append(action('Kaldır',()=>edit(null)))
 parent.append(box)
}
function batch(){
 const body=panel('Birden fazla günü düzenle')
 const start=inputFor(body,'İlk gün','date',selectedDay),end=inputFor(body,'Son gün','date',selectedDay)
 start.max=end.max=today()
 const options=state.habits.filter(h=>!supplement(h)&&!['vit-d','omega','magnesium','creatine'].includes(h.id))
 const choice=selectField(body,'Alışkanlık',options.map(h=>[h.id,h.name]))
 body.append(node('p','hint','En fazla 31 gün. Yalnızca planlı ve boş kayıtlar doldurulur. Takviyeler ve miktar hedefleri tek tek girilir.'),action('Günleri önizle',()=>{
  const h=findHabit(choice.value)
  if(!h||!validDate(start.value)||!validDate(end.value)||end.value<start.value||end.value>today()||end.value>dateAfter(start.value,30))return toast('Aralığı kontrol et.')
  const list=[]
  for(let k=start.value;k<=end.value;k=dateAfter(k,1)){
   const v=versionFor(h,k)
   if(activeToday(h,parseDay(k))&&!amount(h,k)&&!state.outcomes?.[k]?.[h.id]&&(!v.goalType||v.goalType==='check'))list.push(k)
  }
  if(!list.length)return toast('Uygun boş kayıt bulunamadı.')
  const page=panel(h.name)
  page.append(node('p','hint',list.map(k=>longDate(parseDay(k))).join(' · ')),action(list.length+' günü tamamlandı işaretle',()=>transaction(()=>{
   for(const k of list){
    ;(state.checks[k]??={})[h.id]=true
    ;(state.events??=[]).push({day:k,id:h.id,name:versionFor(h,k).name,before:0,after:1,at:Date.now()})
   }
   if(list[0]<state.started)state.started=list[0]
  },'Günler kaydedildi.'),true))
 }))
}

function sketch(){
 const day=selectedDay,body=panel('Kalem notu')
 body.append(node('p','hint',longDate(parseDay(day))+' · S Pen veya parmakla çiz. Kalem basıncı çizgi kalınlığını belirler.'))
 const c=node('canvas');c.width=900;c.height=720
 c.style.cssText='touch-action:none;background:#fffaf0;width:100%;border-radius:16px'
 const ctx=c.getContext('2d')
 const paths=structuredClone(state.logs?.[day]?.ink||[])
 const pen=selectField(body,'Çizim aracı',[['#27272a','Mürekkep'],['#155e75','Mavi'],['#c2410c','Turuncu'],['#fffaf0','Silgi']])
 let live=null
 function draw(){
  ctx.clearRect(0,0,c.width,c.height)
  ctx.lineCap='round'
  for(const path of paths){
   ctx.strokeStyle=path.color
   path.points.forEach(([x,y,w],i)=>{
    const [a,b]=path.points[i-1]||[x+.1,y]
    ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x,y);ctx.stroke()
   })
  }
 }
 function point(e){
  if(e.pointerId!==live)return
  const r=c.getBoundingClientRect(),line=paths.at(-1)
  line.points.push([Math.round((e.clientX-r.left)*900/r.width),Math.round((e.clientY-r.top)*720/r.height),line.color==='#fffaf0'?40:Math.round(2+10*e.pressure)])
  draw()
 }
 c.onpointerdown=e=>{
  if(live!==null)return
  live=e.pointerId;c.setPointerCapture(live);paths.push({color:pen.value,points:[]});point(e)
 }
 c.onpointermove=point
 c.onlostpointercapture=e=>{if(live===e.pointerId)live=null}
 body.append(c,action('Son çizgiyi geri al',()=>{paths.pop();draw()}),action('Çizimi kaydet',()=>transaction(()=>{
  const log=(state.logs??={})[day]??={}
  if(paths.length)log.ink=paths;else delete log.ink
 },'Çizim kaydedildi.'),true))
 draw()
}
function monthlyReview(){
 const body=panel('Aylık değerlendirme')
 const months=[]
 for(let d=parseDay(today());dayKey(d).slice(0,7)>=state.started.slice(0,7);d=new Date(d.getFullYear(),d.getMonth()-1,1,12)){
  months.push([dayKey(d).slice(0,7),format(d,{month:'long',year:'numeric'})])
 }
 const pick=selectField(body,'Ay',months)
 const box=node('div');body.append(box)
 pick.onchange=()=>{
  const start=parseDay(pick.value+'-01')
  const days=[]
  for(let d=start;d.getMonth()===start.getMonth()&&dayKey(d)<=today();d=offset(d,1))if(dayKey(d)>=state.started)days.push(info(d))
  const counts=new Map(),rates=[]
  for(const h of state.habits){
   const planned=days.filter(d=>d.habits.includes(h))
   if(!planned.length)continue
   const done=planned.filter(d=>checked(h,d.k)).length
   rates.push({h,rate:done/planned.length,done,n:planned.length})
   for(const d of planned){
    const reason=record(h,d.k).reason
    if(reason&&!checked(h,d.k))counts.set(reason,(counts.get(reason)||0)+1)
   }
  }
  rates.sort((a,b)=>b.rate-a.rate)
  const total=rates.reduce((s,x)=>s+x.n,0),done=rates.reduce((s,x)=>s+x.done,0)
  box.replaceChildren(node('h3','',total?done+' / '+total+' · %'+Math.round(100*done/total):'Bu ay plan yok.'))
  for(const [reason,n] of [...counts].sort((a,b)=>b[1]-a[1]))box.append(node('p','hint',reason+' · '+n))
  for(const x of rates){
   const bar=node('progress');bar.max=x.n;bar.value=x.done
   box.append(node('p','hint',x.h.name+' · '+x.done+' / '+x.n),bar)
  }
 }
 if(months.length){
  pick.onchange()
  body.append(action('PDF olarak kaydet',()=>{
   const title='Rutin · '+pick.selectedOptions[0].textContent
   if(nativeStore?.printReport)nativeStore.printReport(title+'\n\n'+box.innerText)
   else{
    const article=node('article','printable')
    article.append(node('h1','',title),box.cloneNode(true))
    document.body.append(article)
    try{window.print()}finally{article.remove()}
   }
  }))
 }
}
// @include languages.js
async function setFolderKey(pass){
    const salt=crypto.getRandomValues(new Uint8Array(16))
    const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveBits'])
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},material,256)
    return nativeStore.configure(JSON.stringify({key:encodeBytes(bits),salt:encodeBytes(salt)}))
}
function securityPage(){
 const body=panel('Veri güvenliği')
 const summary=node('div','panel')
 body.append(summary)
 const stamp=n=>n?new Date(n).toLocaleString('tr-TR'):'Henüz doğrulanmadı'
 function inspect(full){
  summary.replaceChildren()
  const row=(k,v)=>{const line=node('div','spread');line.append(node('span','hint',k),node('strong','',v));summary.append(line)}
  row('İşaretli gün',String(Object.keys(state.checks).length))
  row('Son kayıt',stamp(+read(key+'-last')))
  row('Son dosya eşleşmesi',stamp(+read(key+'-verifiedAt')))
  if(lastCopy)row('Seçilen dosya',lastCopy===JSON.stringify(state)?'Güncel':'İçerik farklı')
  if(!nativeStore?.report){summary.append(node('p','hint','Tarayıcıdaki ana kayıt ve yerel kopyalar şifresiz. Tarayıcı verileri silinirse kaybolur. Parolalı dosyayı ayrıca sakla.'));return}
  const r=JSON.parse(nativeStore.report(full))
  if(r.error){summary.append(node('p','hint','Depo okunamadı. Mevcut kopyalarını koru.'));return}
  row('Ana kayıt',blocked?'Okunamadı':'AES-256-GCM')
  row('Cihaz kopyası',stamp(r.local))
  row('Klasör',nativeStore.enabled()?stamp(r.outside):'Kapalı')
  if(r.folderLost)summary.append(node('p','hint','Klasör izni kayboldu. Klasörü yeniden seç.'),action('Klasörü yeniden bağla',async()=>{
   const pass=await passwordDialog(false)
   if(pass&&await setFolderKey(pass))nativeStore.chooseFolder()
  }))
  row('Yedekleme',r.pending?'Bekliyor':'Bekleyen işlem yok')
  row('Günlük kopya',String(r.copies))
  if(full){
   row('SQLite denetimi',r.ok?'Geçti':'Kontrol gerekli')
   row('Açılabilen kopya',r.valid+' / '+r.copies)
   row('Güncel kayıtla aynı kopya',r.match?'Var':'Yok')
  }
 }
 inspect(false)
 if(nativeStore?.report){
  body.append(action('Kayıt ve cihaz kopyalarını doğrula',()=>inspect(true),true),action('Şimdi yedekle',()=>{
   nativeStore.retryCopy();inspect(false)
   setTimeout(()=>{if(summary.isConnected)inspect(false)},2500)
  }),action('Cihaz kopyalarını aç',()=>$('#nativeHistory').click()))
 }
 body.append(action('Parolalı yedek indir',()=>$('#privateCopy').click()),action('Dosyayı kontrol et',()=>{closeSheet();openProfile();$('#verifyCopy').click()}))
 if(nativeStore?.configure&&nativeStore.enabled())body.append(action('Yeni klasör parolası belirle',async()=>{
  const pass=await passwordDialog(false)
  if(pass&&await setFolderKey(pass)&&nativeStore.rotateKey())toast('Sonraki yedekler yeni parolayla korunacak. Eski parolanı da sakla.')
 }))
 body.append(node('p','hint','Klasördeki dosyayı ayrıca kontrol et. Cihaz kopyaları uygulama kaldırılınca kaybolabilir. Parola değişikliği eski dosyalara uygulanmaz.'))
 const file=node('input');file.type='file';file.accept='.json,application/json';file.hidden=true
 file.onchange=async()=>{
  const f=file.files[0];file.value=''
  if(!f)return
  try{
   const x=JSON.parse(await f.text())
   if(x.format==='rutin-locked-v1')return toast('Bu yedek zaten parolalı.')
   const data=normalize(x.data||x)
   const pass=await passwordDialog(false);if(!pass)return
   const raw=pack(JSON.stringify(data)),cipher=await protect(pass,raw)
   if(JSON.stringify(await protect(pass,JSON.parse(cipher),true))!==raw)throw Error()
   exportFile('Rutin-kilitli-'+Date.now()+'.json','application/json',cipher)
  }catch{toast('Dosya dönüştürülemedi. Orijinal korundu.')}
 }
 body.append(file,action('Eski JSON yedeğini şifrele',()=>file.click()))
 if(nativeStore?.delay){
  const delay=selectField(body,'Kilit açıksa yeniden doğrulama',[[0,'Hemen'],[30,'30 saniye'],[60,'1 dakika'],[300,'5 dakika']],String(nativeStore.delay()))
  delay.onchange=()=>nativeStore.setDelay(+delay.value)
  body.append(action('Bildirim testi',()=>nativeStore.notifications()?nativeStore.testAlert():nativeStore.allowNotifications()))
 }
 if(nativeStore)body.append(node('h3','','İzinler ve gizlilik'),node('p','hint','Bildirimler ve yeniden başlatma hatırlatmalar için, biyometri kilit için, titreşim dokunma geri bildirimi içindir. Adım ve uyku verileri yalnız izin verip aktarımı başlattığında okunur. İnternet izni yok.'))
}
$('#security').onclick=securityPage
function backupBanner(){
 if(!nativeStore?.report||document.hidden)return
 const banner=$('#backupAlert'),r=JSON.parse(nativeStore.report(false))
 banner.hidden=!r.error&&!r.pending&&!r.folderLost
 banner.textContent=r.folderLost?'Yedek klasörünü yeniden bağla':r.error?'Kayıt denetimi gerekli':r.pending?'Yedek bekliyor · Kontrol et':''
}
$('#backupAlert').onclick=securityPage
if(nativeStore?.report){backupBanner();setInterval(backupBanner,15000)}
function compareRanges(){
 const body=panel('Dönemleri karşılaştır')
 const habit=selectField(body,'Alışkanlık',[['','Tümü'],...state.habits.map(h=>[h.id,h.name])])
 const windows=[[-27,-14],[-13,0]].map(([a,b],i)=>{
  const box=node('div','field-buttons');body.append(box)
  return [inputFor(box,(i+1)+'. başlangıç','date',dateAfter(today(),a)),inputFor(box,'Bitiş','date',dateAfter(today(),b))]
 })
 const output=node('div')
 let csv=[]
 function calculate(){
  output.replaceChildren();csv=[]
  const results=[]
  for(const [a,b] of windows){
   if(!validDate(a.value)||!validDate(b.value)||a.value>b.value||b.value>today()||b.value>dateAfter(a.value,7304)){output.replaceChildren(node('p','hint','En fazla 20 yıllık geçmiş bir aralık seç.'));csv=[];return}
   const group=new Map(),hours=new Map(),summary=[0,0,0,0,0]
   const grid=node('div','heat')
   for(let k=a.value;k<=b.value;k=dateAfter(k,1)){
    if(k<state.started)continue
    let done=0,total=0
    for(const h of info(parseDay(k)).habits){
     if(habit.value&&h.id!==habit.value)continue
     const v=versionFor(h,k),r=record(h,k)
     const idx=checked(h,k)?0:amount(h,k)?1:r.alternative?2:r.reason?3:4
     const cat=v.category||'Genel',g=group.get(cat)||[0,0]
     summary[idx]++;total++;g[1]++
     if(!idx){done++;g[0]++}
     group.set(cat,g)
     csv.push([k,v.name,cat,amount(h,k),['Tamam','Kısmi','B planı','Aksama','Boş'][idx],r.reason||''])
    }
    if(total&&dateAfter(a.value,365)>=b.value){
     const day=button('',k+' · '+done+'/'+total,()=>{closeSheet();goToDay(k)})
     day.style.background='color-mix(in srgb,var(--accent) '+Math.round(100*done/total)+'%,var(--sub))'
     day.textContent=parseDay(k).getDate();grid.append(day)
    }
   }
   for(const e of state.events||[])if(e.day>=a.value&&e.day<=b.value&&e.after>0&&(!habit.value||habit.value===e.id)){
    const hour=new Date(e.at).getHours();hours.set(hour,(hours.get(hour)||0)+1)
   }
   const total=summary.reduce((x,y)=>x+y,0),rate=total?Math.round(100*summary[0]/total):null
   results.push(rate)
   const card=node('div','panel')
   card.append(node('h3','',a.value+' – '+b.value+' · '+(rate===null?'—':'%'+rate)),node('p','hint',['Tamam','Kısmi','B planı','Aksama','Boş'].map((x,i)=>x+' '+summary[i]).join(' · ')))
   for(const [cat,[n,t]] of group)card.append(node('p','hint',cat+' · '+n+'/'+t))
   if(hours.size)card.append(node('p','hint','En çok işaretleme yapılan saat · '+[...hours].sort((a,b)=>b[1]-a[1])[0][0]+'.00'))
   if(grid.children.length)card.append(grid)
   output.append(card)
  }
  if(results.every(n=>n!==null))output.prepend(node('h3','', 'Değişim · '+(results[1]-results[0])+' yüzde puan'))
 }
 body.append(action('Karşılaştır',calculate,true),action('Ayrıntılı CSV indir',()=>{
  calculate()
  if(!csv.length)return toast('Kayıt bulunamadı.')
  const cell=v=>'"'+String(v).replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"'
  exportFile('Rutin-analiz.csv','text/csv','\uFEFF'+[['Tarih','Alışkanlık','Kategori','Miktar','Durum','Sebep'],...csv].map(row=>row.map(cell).join(';')).join('\r\n'))
 }),output)
 calculate()
}
$('#compare').onclick=compareRanges

protectLegacy()
if(nativeStore?.testBuild?.()){
 $('.brand').append(node('small','','Test'))
 document.documentElement.classList.add('test-build')
}
const fresh=!blocked&&savedRaw===null
copyStatus()
if(!blocked&&migrateBrushing())save()
else if(fresh)save()
else if(!blocked)updateAgenda()
render()
if(nativeStore?.shortcut?.()==='privacy')healthInfo()
else if(fresh)planEditor(today(),'Yoğun gün',true)
else if(!blocked&&nativeStore?.shortcut){
 const route=nativeStore.shortcut()
 if(route==='training')training()
 if(route==='stock')stockList()
 if(route==='measurements')measurements()
}
function nativeAction(day,id){
 if(blocked||day!==today())return
 const [habitId,slot]=id.split('~')
 const h=findHabit(habitId)
 if(slot&&(!h||!versionFor(h,day).slots?.includes(slot)||selectedSlots(h,day).includes(slot)))return
 if(!h||checked(h,day)||!activeToday(h,parseDay(day))||(versionFor(h,day).days==='flex'&&weekGoal(h,day).complete))return
 if($('.overlay.open'))closeSheet()
 goToDay(day);toggle(h,slot)
}
if(nativeStore)setInterval(()=>{if($('#profileOverlay').classList.contains('open'))copyStatus()},2500)


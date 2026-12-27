const pad=n=>String(n).padStart(2,'0')
function dayKey(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function parseDay(k){const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d,12)}
function offset(d,delta){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+delta,12)}
let rollover=Number(read(key+'-rollover'))||0
function localDay(){
 const d=new Date()
 return offset(d,d.getHours()<rollover?-1:0)
}
const todayKey=()=>dayKey(localDay())
const format=(d,options={day:'numeric',month:'long'})=>d.toLocaleDateString(document.documentElement.lang||'tr-TR',options)
const longDate=d=>format(d,{day:'numeric',month:'long',year:'numeric'})
const validDate=k=>typeof k==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(k)&&dayKey(parseDay(k))===k

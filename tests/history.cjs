const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
 const p=await b.newPage({viewport:{width:412,height:915},offline:true})
 await p.goto(require('url').pathToFileURL(process.cwd()+'/Rutin-Kisisel.html').href)
 const result=await p.evaluate(async()=>{
  closeSheet()
  let out=[]
  for(const years of [10,20]){
   state.started=dateAfter(today(),-365*years)
   for(let i=0;i<years*365;i++)state.checks[dateAfter(today(),-i)]=Object.fromEntries(state.habits.map(h=>[h.id,true]))
   const start=performance.now()
   const saved=persist()
   const middle=performance.now()
   render()
   const end=performance.now()
   const cipher=JSON.parse(await protect('test-only-xyz',pack(savedRaw)))
   const check=await protect('test-only-xyz',cipher,true)
   out.push({years,saved,days:Object.keys(check.data.checks).length,saveMs:middle-start,renderMs:end-middle})
  }
  return out
 })
 console.log(result)
 assert.ok(result.every(x=>x.saved&&x.days===365*x.years))
 await p.reload()
 assert.equal(await p.evaluate(()=>Object.keys(state.checks).length),7300)
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,200));process.exitCode=1})

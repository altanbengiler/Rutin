const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
  for(const years of [1,5,10]){
   const page=await b.newPage({offline:true,viewport:{width:412,height:915}})
   await page.goto(require('url').pathToFileURL(process.cwd()+'/Rutin-Kisisel.html').href)
   await page.evaluate(years=>{
    closeSheet()
    const canvas=document.createElement('canvas')
    canvas.width=480;canvas.height=360
    const ctx=canvas.getContext('2d')
    const gradient=ctx.createLinearGradient(0,0,480,360)
    gradient.addColorStop(0,'#1b2435');gradient.addColorStop(1,'#ffb541')
    state.logs={}
    state.started=dateAfter(today(),1-years*365)
    for(let i=0;i<years*365;i++){
     const date=dateAfter(today(),-i)
     state.checks[date]={gym:true,water:true,sleep:true}
     if(i%30===0){
      ctx.fillStyle=gradient;ctx.fillRect(0,0,480,360)
      ctx.fillStyle='#fff';ctx.fillText(date,50,100)
      state.logs[date]={photo:canvas.toDataURL('image/jpeg',.72)}
     }
    }
    if(!persist())throw Error('save failed')
   },years)
   await page.reload()
   const result=await page.evaluate(async()=>{
    const loadMs=performance.now()
    const before=performance.now()
    toggle(findHabit('gym'))
    const checkMs=performance.now()-before
    const start=performance.now()
    const packed=await protect('synthetic-only',pack(savedRaw))
    const backupMs=performance.now()-start
    const restored=await protect('synthetic-only',JSON.parse(packed),true)
    if(JSON.stringify(restored.data)!==savedRaw)throw Error('backup mismatch')
    return {days:Object.keys(state.checks).length,images:Object.keys(state.logs).length,bytes:packed.length,loadMs,checkMs,backupMs}
   })
   assert.equal(result.days,365*years)
   assert.equal(result.images,Math.ceil(365*years/30))
   console.log(JSON.stringify(result))
   await page.close()
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,400));process.exitCode=1})

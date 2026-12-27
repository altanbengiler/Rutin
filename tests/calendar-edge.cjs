const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
  const p=await b.newPage({viewport:{width:412,height:915}})
  await p.goto(require('node:url').pathToFileURL(process.cwd()+'/Rutin-Kisisel.html').href)
  await p.getByText('Tümünü kullan',{exact:true}).click()
  const results=await p.evaluate(()=>{
   const h={id:'edge',name:'Ay sonu',days:'monthly',activeFrom:'2024-01-31',target:1}
   const month=['2024-01-31','2024-02-29','2024-03-31','2024-04-30'].map(k=>baseActive(h,parseDay(k)))
   h.days='everyday'
   state.leave=[{from:'2024-02-28',until:'2024-02-29',ids:[h.id]}]
   const leave=['2024-02-27','2024-02-28','2024-02-29','2024-03-01'].map(k=>activeToday(h,parseDay(k)))
   h.goalType='quantity';h.target=2.5
   state.checks['2024-03-01']={[h.id]:2.4}
   state.checks['2024-03-02']={[h.id]:2.5}
   return {month,leave,quantity:['2024-03-01','2024-03-02'].map(k=>checked(h,k))}
  })
  assert.deepEqual(results,{month:[true,false,true,false],leave:[true,false,false,true],quantity:[false,true]})
  console.log('calendar edge OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

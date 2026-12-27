const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
  const p=await b.newPage({viewport:{width:360,height:800},offline:true})
  p.setDefaultTimeout(4500)
  p.on('pageerror',e=>console.error(e.message))
  await p.goto(require('url').pathToFileURL(process.cwd()+'/Rutin-Kisisel.html').href)
  const click=text=>p.getByText(text,{exact:true}).filter({visible:true}).first().click()
  await click('Tümünü kullan')
  await p.locator('[data-id=brush-am] .repeat-controls button').first().click()
  const raw=await p.evaluate(()=>savedRaw)
  const file=await p.evaluate(()=>{
   const copy=structuredClone(state)
   copy.slotChecks[today()]['brush-am']=['Akşam']
   return pack(JSON.stringify(copy))
  })
  await p.locator('#navSettings').click()
  await p.setInputFiles('#importFile',{name:'backup.json',mimeType:'application/json',buffer:Buffer.from(file)})
  await click('Kayıtları birleştir')
  await p.selectOption('#toolsBody select','both')
  await click('Seçimleri uygula')
  await p.reload()
  assert.equal(await p.evaluate(()=>localStorage.getItem(key+'-before-restore')),raw)
  assert.deepEqual(await p.evaluate(()=>[amount(findHabit('brush-am')),state.slotChecks[today()]['brush-am']]),[2,['Sabah','Akşam']])
  assert.ok(await p.evaluate(()=>{
   const previous=savedRaw
   const set=Storage.prototype.setItem
   Storage.prototype.setItem=function(k,v){if(k.endsWith('-before-restore'))throw Error('quota');set.call(this,k,v)}
   try{restore({...state,name:'wrong'})}finally{Storage.prototype.setItem=set}
   return JSON.stringify(state)===previous&&currentRaw()===previous
  }))
  await p.evaluate(()=>{
   const copy=structuredClone(state)
   const h=copy.habits.find(h=>h.id==='brush-am')
   h.name='Yeni plan'
   copy.checks[today()][h.id]=1
   copy.slotChecks[today()][h.id]=['Akşam']
   reviewMerge(copy,mergeIssues(copy))
  })
  await p.selectOption('#toolsBody select','file')
  await click('Seçimleri uygula')
  await p.reload()
  assert.deepEqual(await p.evaluate(()=>[findHabit('brush-am').name,amount(findHabit('brush-am')),state.slotChecks[today()]['brush-am']]),['Yeni plan',1,['Akşam']])
  console.log('recovery OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,350));process.exitCode=1})

const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
 const p=await b.newPage({viewport:{width:320,height:800},hasTouch:true,offline:true})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(4000)
 await p.clock.setFixedTime(new Date(2026,11,17,12))
 await p.goto(require('url').pathToFileURL(process.cwd()+'/Rutin-Kisisel.html').href)
 const click=x=>p.locator(x).first().click(),txt=x=>p.getByText(x,{exact:true}).filter({visible:true}).first().click()
 await txt('Tümünü kullan')
 await click('#navAdd');await click('#examples summary')
 await p.waitForSelector('#suggestions button')
 assert.equal(await p.locator('#suggestions button').count(),60)
 await p.fill('#libraryQuery','ogunune sebze ekle')
 const vegetable = p.locator('#suggestions button')
 assert.equal(await vegetable.count(),1)
 const layout = await vegetable.evaluate(row=>{
  const copy = row.querySelector('.preset-copy')
  const icon = row.querySelector('.hicon')
  const action = row.querySelector('strong')
  return {
   duplicateText: Array.from(row.childNodes).some(child=>child.nodeType===Node.TEXT_NODE),
   ordered: icon.getBoundingClientRect().right<=copy.getBoundingClientRect().left
    && copy.getBoundingClientRect().right<=action.getBoundingClientRect().left,
   width: copy.clientWidth,
   height: row.offsetHeight,
   fits: row.scrollWidth===row.clientWidth
  }
 })
 assert.equal(layout.duplicateText,false)
 assert.equal(layout.ordered,true)
 assert.ok(layout.width>=110 && layout.height<116 && layout.fits,JSON.stringify(layout))
 await p.setViewportSize({width:412,height:915})
 await p.fill('#libraryQuery','yuruyus')
 await click('#suggestions button')
 assert.equal(await p.inputValue('#habitName'),'Kısa yürüyüş')
 assert.equal(await p.inputValue('#flexGoal'),'3')
 assert.equal(await p.inputValue('#goal'),'10')
 assert.equal(await p.evaluate(()=>state.habits.length),8)
 await click('#saveHabit')
 await p.reload()
 assert.deepEqual(await p.evaluate(()=>{const h=state.habits.at(-1);return [h.name,h.days,h.weekly,h.target,h.unit,h.category]}),['Kısa yürüyüş','flex',3,10,'dk','Hareket'])
 await click('#navAdd');await click('#examples summary')
 await p.selectOption('#libraryCategory','Öğrenme')
 assert.equal(await p.locator('#suggestions button').count(),6)
 assert.equal(await p.evaluate(()=>{
 const snapshot=JSON.stringify(state)
 if(new Set(library.map(x=>x.title)).size!==60)throw Error('duplicate')
 for(const t of library){
  $('#libraryQuery').value='';$('#libraryCategory').value=t.category;showLibrary()
  const b=Array.from($('#suggestions').children).find(x=>x.getAttribute('aria-label').startsWith(t.title+' · '))
  if(b.disabled)continue
  b.click()
  if($('#habitName').value!==t.title||$('#category').value!==t.category||+$('#goal').value!==(t.target||1)||$('#habitDays').value!==(t.weekly?'flex':'everyday')||!$('#habitForm').checkValidity())throw Error(t.title)
 }
 return JSON.stringify(state)===snapshot
 }),true)
 assert.deepEqual(errors,[])
 console.log('60 templates OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,480),e.stack.slice(-160));process.exitCode=1})

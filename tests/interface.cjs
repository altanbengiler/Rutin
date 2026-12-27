const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('url').pathToFileURL(process.cwd()+'/Rutin-Kisisel.html').href
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
  const p=await b.newPage({offline:true,viewport:{width:412,height:915},hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  p.setDefaultTimeout(4500)
  const click=x=>p.locator(x).first().click()
  const shot=async label=>{
   await p.evaluate(()=>Promise.all(document.getAnimations().map(a=>a.finished.catch(()=>{}))))
   await p.screenshot({path:'Onizleme/49/'+label+'.png'})
   const overflow=await p.evaluate(()=>[document.documentElement,...document.querySelectorAll('.overlay.open .sheet')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>[el.className,el.scrollWidth,el.clientWidth]))
   assert.deepEqual(overflow,[],label+' '+JSON.stringify(overflow))
  }
  await p.goto(url)
  await shot('welcome')
  await click('#intro button')
  assert.equal(await p.locator('.habit').count(),3)
  await p.evaluate(()=>{document.querySelector("#toast").classList.remove("show");state.habits=structuredClone(defaults);state.started=dateAfter(today(),-21);for(let n=0;n<21;n++)state.checks[dateAfter(today(),-n)]=Object.fromEntries(state.habits.slice(0,1+(n*5+2)%8).map(h=>[h.id,h.id==='brush-am'?2:true]));persist();render()})
  for(const [name,width,height] of [['phone',412,915],['small',320,694],['wide',915,412],['light',390,844],['oled',412,915]]){
   await p.setViewportSize({width,height})
   await p.evaluate(name=>{
    changeTheme(name==='light'?'light':'dark')
    document.documentElement.classList.toggle('largeText',name==='small')
    prefs.oled=name==='oled';applyDesign()
    document.documentElement.classList.toggle('reach',name==='oled')
    scrollTo(0,0)
   },name)
   await shot(name)
   for(const [selector,screen] of [['[data-tab=stats]','stats'],['#navSettings','profile'],['#navAdd','form']]){
    await click(selector)
    await shot(name+'-'+screen)
    await click('.open .close')
   }
  }
  await click('#navAdd')
  await p.setViewportSize({width:412,height:410})
  await click('#saveHabit')
  assert.equal(await p.getAttribute('#habitName','aria-invalid'),'true')
  await p.fill('#habitName','Test')
  await click('#saveHabit')
  assert.equal(await p.locator('.habit').count(),9)
  await click('[data-id=brush-am] .repeat-controls button')
  assert.ok(await p.evaluate(()=>document.activeElement.closest('.repeat-controls')!==null))
  assert.deepEqual(errors,[])
  console.log('interface OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,480),e.stack.slice(-100));process.exitCode=1})

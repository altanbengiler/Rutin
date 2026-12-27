const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
  const p=await b.newPage({offline:true,viewport:{width:360,height:800}})
  p.setDefaultTimeout(5000)
  await p.goto(require('url').pathToFileURL(process.cwd()+'/Rutin-Kisisel.html').href)
  const cipher=await p.evaluate(async()=>{
   const saved=structuredClone(state)
   saved.name='Test aktarım'
   saved.checks[today()]={water:true}
   return protect('example-only-restore',pack(JSON.stringify(saved)))
  })
  const [picker]=await Promise.all([p.waitForEvent('filechooser'),p.getByText('Yedekten başla',{exact:true}).click()])
  await picker.setFiles({name:'demo.json',mimeType:'application/json',buffer:Buffer.from(cipher)})
  await p.fill('dialog[open] input[type=password]','example-only-restore')
  await p.locator('dialog button[type=submit]').click()
  await p.getByText('Mevcut kayıtları değiştir',{exact:true}).click()
  await p.locator('#toolsBody .primary').click()
  await p.reload()
  assert.deepEqual(await p.evaluate(()=>[state.name,checked(findHabit('water'))]),['Test aktarım',true])
  console.log('first restore OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,320));process.exitCode=1})

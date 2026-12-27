const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
function bundle(file,parents=[]){
 if(parents.includes(file))throw Error('Circular include: '+file)
 const source=fs.readFileSync(path.join(__dirname,'src',file),'utf8')
 return source.replace(/^\/\/ @include ([a-z]+\.js)\n/gm,(_,child)=>bundle(child,[...parents,file]))
}
const output=path.join(__dirname,'..','Rutin-Kisisel.html')
const html=bundle('layout.html')
new vm.Script(html.split('<script>')[1].split('</script>')[0])
if(!fs.existsSync(output)||fs.readFileSync(output,'utf8')!==html){
 fs.writeFileSync(output+'.tmp',html)
 fs.renameSync(output+'.tmp',output)
}

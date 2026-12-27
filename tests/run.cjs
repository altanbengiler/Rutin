const {readdirSync}=require('node:fs')
const {execFileSync}=require('node:child_process')
const run=file=>execFileSync(process.execPath,[file],{stdio:'inherit',timeout:120000})
run('personal/build.cjs')
for(const file of readdirSync('tests').sort()){
 if(file.endsWith('.cjs')&&!['upgrade.cjs','run.cjs'].includes(file))run('tests/'+file)
}
run('smoke.cjs')

const env=process.env
const db=env.DATABASE_URL ? new (require('pg').Pool)({connectionString:env.DATABASE_URL,connectionTimeoutMillis:5000}) : null
async function init(client, seed){
  await client.query('CREATE TABLE IF NOT EXISTS rutin_store(id integer PRIMARY KEY, rev integer NOT NULL DEFAULT 0, payload jsonb NOT NULL)')
  await client.query('INSERT INTO rutin_store(id,payload) VALUES(1,$1) ON CONFLICT DO NOTHING',[JSON.stringify(seed)])
}
async function load(client){
  const {rows:[row]}=await client.query('SELECT rev,payload FROM rutin_store WHERE id=1')
  return Object.defineProperty(row.payload,'dbRevision',{value:row.rev})
}
async function save(client,store){
  const result=await client.query('UPDATE rutin_store SET payload=$1, rev=rev+1 WHERE id=1 AND rev=$2 RETURNING rev',[JSON.stringify(store),store.dbRevision])
  if(!result.rows.length)throw Object.assign(Error('conflict'),{status:409})
}
module.exports={db,init,load,save}

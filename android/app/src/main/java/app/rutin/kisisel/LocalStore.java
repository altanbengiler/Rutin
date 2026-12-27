package app.rutin.kisisel;

import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;
import android.util.AtomicFile;
import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.security.*;
import java.text.SimpleDateFormat;
import java.nio.charset.StandardCharsets;
import org.json.*;

final class LocalStore extends SQLiteOpenHelper {
    private static final Object LOCK=new Object();
    private static final ScheduledExecutorService copies=Executors.newSingleThreadScheduledExecutor();
    private static ScheduledFuture<?> pending;
    private static final Object COPY_LOCK=new Object();
    private void schedule(String day,String raw){
        try{
            if(pending!=null)pending.cancel(false);
            pending=copies.schedule(this::flush,350,TimeUnit.MILLISECONDS);
        }catch(Exception ignored){}
    }
    void installRetry(){
        try{
            android.app.job.JobScheduler jobs=app.getSystemService(android.app.job.JobScheduler.class);
            if(jobs.getPendingJob(401)==null)jobs.schedule(new android.app.job.JobInfo.Builder(401,
                new android.content.ComponentName(app,"app.rutin.kisisel.BackupJob"))
                .setPeriodic(15*60*1000L).setPersisted(true).build());
        }catch(Exception e){status="Arka plan denetimi başlatılamadı.";}
        schedule("", "");
    }
    private void mark(SQLiteDatabase db){
        db.execSQL("CREATE TABLE IF NOT EXISTS backup_queue(id INTEGER PRIMARY KEY, token TEXT NOT NULL)");
        db.execSQL("INSERT OR REPLACE INTO backup_queue VALUES(1,?)",new Object[]{UUID.randomUUID().toString()});
    }
    private String token(SQLiteDatabase db){
        try(Cursor c=db.rawQuery("SELECT token FROM backup_queue WHERE id=1",null)){return c.moveToFirst()?c.getString(0):"";}
    }
    void retry(){
        synchronized(LOCK){
            try{SQLiteDatabase db=getWritableDatabase();if(!load(db).isEmpty()){mark(db);schedule("","");}}
            catch(Exception e){status="Kayıt okunamadı.";}
        }
    }
    void flush(){
        synchronized(COPY_LOCK){
            try{
                String id,raw;
                synchronized(LOCK){
                    SQLiteDatabase db=getWritableDatabase();
                    id=token(db);if(id.isEmpty())return;
                    raw=load(db);if(raw.isEmpty())return;
                }
                String day=new SimpleDateFormat("yyyy-MM-dd",Locale.US).format(new Date());
                boolean local=backup(day,raw);
                boolean folderOk=outside(raw);
                if(local&&folderOk)synchronized(LOCK){
                    getWritableDatabase().delete("backup_queue","token=?",new String[]{id});
                }
            }catch(Exception e){status="Yedek bekliyor. Tekrar dene.";}
        }
    }
    String report(boolean verify){
        synchronized(LOCK){
            try{
                SQLiteDatabase db=getReadableDatabase();
                JSONObject result=new JSONObject().put("pending",!token(db).isEmpty()).put("copies",list().length)
                    .put("local",app.getSharedPreferences("copy",0).getLong("localAt",0))
                    .put("outside",app.getSharedPreferences("copy",0).getLong("externalAt",0));
                String folder=app.getSharedPreferences("copy",0).getString("tree",null);
                if(enabled()){
                    boolean granted=false;
                    for(android.content.UriPermission permission:app.getContentResolver().getPersistedUriPermissions()){
                        if(permission.getUri().toString().equals(folder)&&permission.isReadPermission()&&permission.isWritePermission()){
                            granted=true;
                            break;
                        }
                    }
                    result.put("folderLost",!granted);
                }
                if(verify){
                    String raw=load(db);
                    int valid=0;boolean match=false;
                    for(String id:list()){
                        String copy=get(id);
                        if(!copy.isEmpty()){valid++;match|=copy.equals(raw);}
                    }
                    result.put("valid",valid).put("match",match);
                    try(Cursor c=db.rawQuery("PRAGMA quick_check",null)){result.put("ok",c.moveToFirst()&&"ok".equals(c.getString(0))&&!raw.isEmpty());}
                }
                return result.toString();
            }catch(Exception e){return "{\"error\":true}";}
        }
    }
    private final File dir;
    private final Context app;
    private static volatile String external="";
    boolean configure(String config){
        try{
            Vault.portable(config,"{}");
            String sealed=vault.lock("folder",config);
            return app.getSharedPreferences("copy",0).edit().putString("pendingKey",sealed).commit();
        }catch(Exception e){return false;}
    }
    void folder(android.net.Uri uri){
        android.content.SharedPreferences prefs=app.getSharedPreferences("copy",0);
        String wrapped=prefs.getString("pendingKey",null);
        if(uri!=null&&wrapped==null)return;
        prefs.edit().remove("externalAt").remove("pendingKey").putString("wrapped",uri==null?null:wrapped).putString("tree",uri==null?null:uri.toString()).apply();
        external="";
        String raw=read();
        if(!raw.isEmpty()&&!raw.equals("ERROR"))retry();
    }
    boolean enabled(){return app.getSharedPreferences("copy",0).contains("wrapped");}
    private boolean outside(String raw){
        String tree=app.getSharedPreferences("copy",0).getString("tree",null);
        if(tree==null||!enabled())return true;
        try{
            android.net.Uri uri=android.net.Uri.parse(tree);
            android.net.Uri parent=android.provider.DocumentsContract.buildDocumentUriUsingTree(uri,android.provider.DocumentsContract.getTreeDocumentId(uri));
            android.content.ContentResolver resolver=app.getContentResolver();
            String date=new SimpleDateFormat("yyyy-MM-dd",Locale.US).format(new Date());
            String key="sealed-"+tree.hashCode()+"-"+date;
            android.content.SharedPreferences prefs=app.getSharedPreferences("copy",0);
            String old=prefs.getString(key,null),older=prefs.getString(key+"-previous",null);
            String name="Rutin-"+date+"-"+System.currentTimeMillis()+".json";
            android.net.Uri target=android.provider.DocumentsContract.createDocument(resolver,parent,"application/json",name);
            if(target==null)throw new IOException();
            byte[] data=Vault.portable(vault.unlock("folder",prefs.getString("wrapped","")),raw);
            try(OutputStream out=resolver.openOutputStream(target,"w")){out.write(data);}
            try(InputStream in=resolver.openInputStream(target)){
                byte[] chunk=new byte[32768];int n;
                MessageDigest digest=MessageDigest.getInstance("SHA-256");
                while((n=in.read(chunk))!=-1)digest.update(chunk,0,n);
                if(!Arrays.equals(digest.digest(),MessageDigest.getInstance("SHA-256").digest(data)))throw new IOException();
            }
            if(!tree.equals(prefs.getString("tree",null)))return false;
            String expired=prefs.getString(key+"-third",null);
            if(!prefs.edit().putString(key,target.toString()).putString(key+"-previous",old).putString(key+"-third",older).putLong("externalAt",System.currentTimeMillis()).commit())return false;
            external=" · Klasör doğrulandı "+new SimpleDateFormat("HH:mm",Locale.US).format(new Date());
            if(expired!=null&&!expired.equals(target.toString())&&!expired.equals(old)&&!expired.equals(older)){
                try{android.provider.DocumentsContract.deleteDocument(resolver,android.net.Uri.parse(expired));}catch(Exception ignored){}
            }
            return true;
        }catch(Exception e){external=" · Klasör yedeğini kontrol et, gerekirse klasörü tekrar seç.";return false;}
    }
    private static volatile String status="";
    private final Vault vault;
    LocalStore(Context context){this(context,new Vault());}
    LocalStore(Context context,Vault vault){
        super(context.getApplicationContext(),"rutin.db",null,3, db -> {
            // Keep the original file for recovery rather than deleting it.
            throw new android.database.sqlite.SQLiteException("Integrity check failed");
        });
        this.vault=vault;
        app=context.getApplicationContext();
        dir=new File(context.getFilesDir(),"recovery");
    }
    @Override public void onConfigure(SQLiteDatabase db){
        try(Cursor cursor=db.rawQuery("PRAGMA secure_delete=ON",null)){cursor.moveToFirst();}
    }
    public void onCreate(SQLiteDatabase db){
        db.execSQL("CREATE TABLE IF NOT EXISTS backup_queue(id INTEGER PRIMARY KEY, token TEXT NOT NULL)");
        db.execSQL("CREATE TABLE parts (part INTEGER PRIMARY KEY, payload BLOB NOT NULL)");
        db.execSQL("CREATE TABLE metadata (id INTEGER PRIMARY KEY, digest TEXT NOT NULL)");
    }
    public void onUpgrade(SQLiteDatabase db,int before,int after){
        if(before<1||before>2||after!=3)throw new IllegalStateException();
        try{
            String previous=load(db,before==1);
            db.execSQL("CREATE TABLE IF NOT EXISTS backup_queue(id INTEGER PRIMARY KEY, token TEXT NOT NULL)");
            if(!previous.isEmpty())write(db,previous);
        }catch(Exception e){throw new IllegalStateException("Migration stopped",e);}
    }
    private static String hash(byte[] bytes)throws Exception{
        return android.util.Base64.encodeToString(MessageDigest.getInstance("SHA-256").digest(bytes),android.util.Base64.NO_WRAP);
    }
    private String load(SQLiteDatabase db)throws Exception{return load(db,false);}
    private String load(SQLiteDatabase db,boolean legacy)throws Exception{
        ByteArrayOutputStream data=new ByteArrayOutputStream();
        try(Cursor c=db.rawQuery("SELECT payload FROM parts ORDER BY part",null)){
            while(c.moveToNext())data.write(c.getBlob(0));
        }
        byte[] raw=data.toByteArray();
        try(Cursor c=db.rawQuery("SELECT digest FROM metadata WHERE id=1",null)){
            if(!c.moveToFirst()){
                if(raw.length==0 && list().length==0)return "";
                throw new IOException();
            }
            if(!hash(raw).equals(c.getString(0)))throw new IOException();
        }
        return joinMedia(db,new String(legacy?raw:vault.open("state",raw),StandardCharsets.UTF_8));
    }
    // Keep the exact serialized text so compare-and-swap is stable across upgrades.
    private static final java.util.regex.Pattern PHOTO=java.util.regex.Pattern.compile("data:image/jpeg;base64,[A-Za-z0-9+/=]{64,}");
    private byte[] splitMedia(SQLiteDatabase db,String current)throws Exception{
        db.execSQL("CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, payload BLOB NOT NULL)");
        java.util.regex.Matcher m=PHOTO.matcher(current);
        JSONArray chunks=new JSONArray();
        Set<String> used=new HashSet<>();
        int start=0;
        while(m.find()){
            String value=m.group();
            byte[] plain=value.getBytes(StandardCharsets.UTF_8);
            if(plain.length>1000000)continue;
            String id=hash(plain);
            if(used.add(id)&&android.database.DatabaseUtils.longForQuery(db,"SELECT count(*) FROM media WHERE id=?",new String[]{id})==0)
                db.execSQL("INSERT INTO media VALUES(?,?)",new Object[]{id,vault.seal("photo"+id,plain)});
            chunks.put(current.substring(start,m.start())).put(id);
            start=m.end();
        }
        try(Cursor c=db.rawQuery("SELECT id FROM media",null)){
            List<String> stale=new ArrayList<>();
            while(c.moveToNext())if(!used.contains(c.getString(0)))stale.add(c.getString(0));
            for(String id:stale)db.delete("media","id=?",new String[]{id});
        }
        return (start==0?current:"R4:"+chunks.put(current.substring(start))).getBytes(StandardCharsets.UTF_8);
    }
    private String joinMedia(SQLiteDatabase db,String text)throws Exception{
        if(!text.startsWith("R4:"))return text;
        JSONArray a=new JSONArray(text.substring(3));
        StringBuilder out=new StringBuilder(a.getString(0));
        for(int i=1;i<a.length();i+=2){
            String id=a.getString(i);
            try(Cursor c=db.rawQuery("SELECT payload FROM media WHERE id=?",new String[]{id})){
                if(!c.moveToFirst())throw new IOException();
                byte[] bytes=vault.open("photo"+id,c.getBlob(0));
                if(!id.equals(hash(bytes)))throw new IOException();
                out.append(new String(bytes,StandardCharsets.UTF_8)).append(a.getString(i+1));
            }
        }
        return out.toString();
    }
    private boolean migrated;
    private synchronized void migrateCopies()throws Exception{
        if(migrated)return;
        List<File> files=new ArrayList<>();
        for(String id:list())files.add(new File(dir,id));
        File prior=new File(app.getFilesDir(),"before-restore.json");
        if(prior.exists())files.add(prior);
        for(File path:files){
            AtomicFile f=new AtomicFile(path);
            if(new JSONObject(new String(f.readFully(),StandardCharsets.UTF_8)).has("sealed"))continue;
            String value=verified(f);
            byte[] data=new JSONObject().put("sealed",vault.lock("copy",value)).toString().getBytes(StandardCharsets.UTF_8);
            FileOutputStream out=f.startWrite();
            try{out.write(data);f.finishWrite(out);}catch(Exception e){f.failWrite(out);throw e;}
            if(!value.equals(verified(f)))throw new IOException();
        }
        migrated=true;
    }
    String read(){
        synchronized(LOCK){
            try{
                String value=load(getReadableDatabase());
                try{migrateCopies();}catch(Exception e){status="Eski kopyaların tümü şifrelenemedi. Parolalı yedek indir.";}
                return value;
            }catch(Exception e){return "ERROR";}
        }
    }
    boolean preserve(String expected){
        synchronized(LOCK){
            try{
                if(expected.isEmpty()||!load(getReadableDatabase()).equals(expected))return false;
                AtomicFile f=new AtomicFile(new File(app.getFilesDir(),"before-restore.json"));
                JSONObject obj=new JSONObject().put("sealed",vault.lock("copy",expected));
                FileOutputStream out=f.startWrite();
                try{out.write(obj.toString().getBytes(StandardCharsets.UTF_8));f.finishWrite(out);}
                catch(Exception e){f.failWrite(out);throw e;}
                return verified(f).equals(expected);
            }catch(Exception e){return false;}
        }
    }
    boolean recover(String current){
        synchronized(LOCK){
            if(!"ERROR".equals(read()))return false;
            try{
                SQLiteDatabase db=getWritableDatabase();
                db.beginTransaction();
                try{
                    try{load(db);return false;}catch(IOException damaged){}
                    String suffix=String.valueOf(System.currentTimeMillis());
                    db.execSQL("ALTER TABLE parts RENAME TO damaged_parts_"+suffix);
                    db.execSQL("ALTER TABLE metadata RENAME TO damaged_meta_"+suffix);
                    if(android.database.DatabaseUtils.longForQuery(db,"SELECT count(*) FROM sqlite_master WHERE name='media'",null)>0)
                        db.execSQL("ALTER TABLE media RENAME TO damaged_media_"+suffix);
                    onCreate(db);
                    write(db,current);
                    db.setTransactionSuccessful();
                }finally{db.endTransaction();}
                schedule(new SimpleDateFormat("yyyy-MM-dd",Locale.US).format(new Date()),current);
                return true;
            }catch(Exception e){return false;}
        }
    }
    boolean commit(String previous,String current){
        synchronized(LOCK){
            try{
                SQLiteDatabase db=getWritableDatabase();
                db.beginTransaction();
                try{
                    if(!load(db).equals(previous))return false;
                    write(db,current);
                    db.setTransactionSuccessful();
                }finally{db.endTransaction();}
                String day=new SimpleDateFormat("yyyy-MM-dd",Locale.US).format(new Date());
                schedule(day,current);
                return true;
            }catch(Exception e){return false;}
        }
    }
    private void write(SQLiteDatabase db,String current)throws Exception{
        byte[] bytes=vault.seal("state",splitMedia(db,current));
        db.execSQL("DELETE FROM parts");
        for(int i=0;i<bytes.length;i+=131072){
            db.execSQL("INSERT INTO parts VALUES (?,?)",new Object[]{i,Arrays.copyOfRange(bytes,i,Math.min(i+131072,bytes.length))});
        }
        db.execSQL("INSERT OR REPLACE INTO metadata VALUES (1,?)",new Object[]{hash(bytes)});
        if(!current.equals(load(db)))throw new IOException();
        mark(db);
    }
    private String verified(AtomicFile file)throws Exception{
        JSONObject wrapper=new JSONObject(new String(file.readFully(),StandardCharsets.UTF_8));
        if(wrapper.has("sealed"))return vault.unlock("copy",wrapper.getString("sealed"));
        String raw=wrapper.getString("raw");
        if(!hash(raw.getBytes(StandardCharsets.UTF_8)).equals(wrapper.getString("hash")))throw new IOException();
        return raw;
    }
    private synchronized boolean backup(String day,String raw){
        try{
            if(!dir.isDirectory()&&!dir.mkdirs())throw new IOException();
            AtomicFile f=new AtomicFile(new File(dir,day+".json"));
            JSONObject wrapper=new JSONObject().put("sealed",vault.lock("copy",raw));
            FileOutputStream out=f.startWrite();
            try{out.write(wrapper.toString().getBytes(StandardCharsets.UTF_8));f.finishWrite(out);}
            catch(Exception e){f.failWrite(out);throw e;}
            if(!verified(f).equals(raw))throw new IOException();
            String[] days=list();
            for(int i=30;i<days.length;i++)new File(dir,days[i]).delete();
            status="Son doğrulanan cihaz kopyası · "+new java.text.SimpleDateFormat("dd.MM.yyyy HH:mm",Locale.US).format(new Date());
            app.getSharedPreferences("copy",0).edit().putLong("localAt",System.currentTimeMillis()).apply();
            return true;
        }catch(Exception e){status="Cihaz kopyası oluşturulamadı. Yedek indir.";return false;}
    }
    private String[] list(){
        String[] files=dir.list((parent,name)->name.matches("[0-9]{4}-[0-9]{2}-[0-9]{2}[.]json"));
        if(files==null)return new String[0];
        Arrays.sort(files,Collections.reverseOrder());return files;
    }
    synchronized String history(){JSONArray rows=new JSONArray(Arrays.asList(list()));
        if(new File(app.getFilesDir(),"before-restore.json").isFile())rows.put("Önceki kayıt");
        return rows.toString();}
    synchronized String get(String id){
        try{if("Önceki kayıt".equals(id))return verified(new AtomicFile(new File(app.getFilesDir(),"before-restore.json")));if(Arrays.asList(list()).contains(id))return verified(new AtomicFile(new File(dir,id)));}
        catch(Exception ignored){}
        return "";
    }
    String status(){return status+external;}
}

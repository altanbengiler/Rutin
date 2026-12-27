package app.rutin.kisisel;
import org.junit.*;
import org.junit.runner.RunWith;
import static org.junit.Assert.*;
import org.robolectric.*;
import org.robolectric.annotation.Config;
import org.json.JSONArray;
import android.content.Context;

@RunWith(RobolectricTestRunner.class)
@Config(sdk=34,manifest=Config.NONE)
public class LocalStoreTest {
 private final Vault vault=new Vault(new javax.crypto.spec.SecretKeySpec(new byte[32],"AES"));
 @Test public void futureWindow()throws Exception{
    org.json.JSONObject state=new org.json.JSONObject("{habits:[{id:'a',name:'A',days:'weekdays'}],reminders:{a:{week:'09:00',end:'22:00'}}}");
    org.json.JSONObject plan=new org.json.JSONObject("{alarms:{}}");
    java.time.LocalDate start=java.time.LocalDate.now().plusDays(40);
    Recurring.extend(plan,state,start);
    int n=plan.getJSONObject("alarms").length();
    assertTrue(n>=21&&n<=23);
    Recurring.extend(plan,state,start);
    assertEquals(n,plan.getJSONObject("alarms").length());
    Recurring.extend(plan,state,start.plusDays(40));
    assertTrue(plan.getJSONObject("alarms").length()>=21);
 }
 @Test public void photosRetainExactBytes()throws Exception{
    LocalStore s=new LocalStore(RuntimeEnvironment.getApplication(),vault);
    String a="data:image/jpeg;base64,"+"Aa+/".repeat(15000);
    String raw=a+"|"+a;
    assertTrue(s.commit("",raw));
    assertEquals(1,android.database.DatabaseUtils.longForQuery(s.getReadableDatabase(),"SELECT count(*) FROM media",null));
    assertTrue(s.commit(raw,raw+"!"));
    assertEquals(raw+"!",s.read());
    assertTrue(s.commit(raw+"!","{}"));
    assertEquals(0,android.database.DatabaseUtils.longForQuery(s.getReadableDatabase(),"SELECT count(*) FROM media",null));
    s.close();
 }
 @Test public void failedBackupRetriedAfterReopen()throws Exception{
    Context c=RuntimeEnvironment.getApplication();
    LocalStore store=new LocalStore(c,vault);
    store.read();
    c.getSharedPreferences("copy",0).edit().putString("tree","content://missing/test").putString("wrapped","wrong").commit();
    assertTrue(store.commit("","sample"));
    store.flush();
    assertTrue(new org.json.JSONObject(store.report(true)).getBoolean("pending"));
    store.close();
    c.getSharedPreferences("copy",0).edit().clear().commit();
    store=new LocalStore(c,vault);
    store.flush();
    org.json.JSONObject r=new org.json.JSONObject(store.report(true));
    assertFalse(r.getBoolean("pending"));
    assertTrue(r.getBoolean("match"));
    assertTrue(r.getBoolean("ok"));
    store.close();
 }
 @Test public void migratePlaintext()throws Exception{
    Context c=RuntimeEnvironment.getApplication();
    String raw="{\"habits\":[],\"checks\":{},\"name\":\"PRIVATE-MARKER\"}";
    byte[] bytes=raw.getBytes("UTF-8");
    String hash=Vault.b64(java.security.MessageDigest.getInstance("SHA-256").digest(bytes));
    LocalStore store=new LocalStore(c,vault);
    android.database.sqlite.SQLiteDatabase db=c.openOrCreateDatabase("rutin.db",0,null);
    store.onCreate(db);
    db.execSQL("INSERT INTO parts VALUES(0,?)",new Object[]{bytes});
    db.execSQL("INSERT INTO metadata VALUES(1,?)",new Object[]{hash});
    db.setVersion(1);db.close();
    java.io.File file=new java.io.File(c.getFilesDir(),"before-restore.json");
    java.nio.file.Files.writeString(file.toPath(),new org.json.JSONObject().put("hash",hash).put("raw",raw).toString());
    assertEquals(raw,store.read());
    assertEquals(raw,store.get("Önceki kayıt"));
    assertFalse(java.nio.file.Files.readString(file.toPath()).contains("PRIVATE-MARKER"));
    store.close();
    assertFalse(new String(java.nio.file.Files.readAllBytes(c.getDatabasePath("rutin.db").toPath()),"ISO-8859-1").contains("PRIVATE-MARKER"));
    byte[] locked=vault.seal("state",bytes);locked[13]^=1;
    assertThrows(java.security.GeneralSecurityException.class,()->vault.open("state",locked));
    String config=new org.json.JSONObject().put("key",Vault.b64(new byte[32])).put("salt",Vault.b64(new byte[16])).toString();
    assertFalse(new String(Vault.portable(config,raw),"UTF-8").contains("PRIVATE-MARKER"));
 }
 @Test public void commitReopenConflictBackupAndCorruption() throws Exception {
    Context c=RuntimeEnvironment.getApplication();
    LocalStore store=new LocalStore(c,vault);
    String first="{\"history\":\""+ "Gün".repeat(550000) +"\"}";
    assertEquals("",store.read());
    assertTrue(store.commit("",first));
    store.close();
    store=new LocalStore(c,vault);
    assertEquals(first,store.read());
    assertFalse(store.commit("","wrong"));
    assertEquals(first,store.read());
    for(int i=0;i<100 && store.history().equals("[]");i++)Thread.sleep(50);
    String id=new JSONArray(store.history()).getString(0);
    assertEquals(first,store.get(id));
    assertTrue(store.preserve(first));
    assertEquals(first,store.get("Önceki kayıt"));
    store.getWritableDatabase().execSQL("DELETE FROM parts WHERE part=0");
    assertEquals("ERROR",store.read());
    assertFalse(store.commit("","default"));
    assertEquals(first,store.get(id));
    assertTrue(store.recover(store.get(id)));
    assertEquals(first,store.read());
    assertFalse(store.recover("wrong"));
    store.close();
 }
}

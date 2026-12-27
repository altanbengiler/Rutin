package app.rutin.kisisel;

import android.app.Activity;
import android.hardware.biometrics.BiometricPrompt;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import java.security.GeneralSecurityException;
import java.security.KeyPairGenerator;
import java.security.KeyStore;
import java.security.PrivateKey;
import java.security.Signature;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import androidx.webkit.WebViewAssetLoader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

public final class MainActivity extends Activity {
    private static final String APP_URL =
        "https://appassets.androidplatform.net/assets/Rutin-Kisisel.html";
    private static final int IMPORT = 1;
    private static final int EXPORT = 2;
    private WebView web;
    private LocalStore store;
    private ValueCallback<Uri[]> picker;
    private String pendingExport;
    private WebView printView;
    private boolean image;
    private volatile boolean unlocked;
    private boolean asking;
    private long backgroundAt;
    private int lockDelay(){return getSharedPreferences("lock",0).getInt("delay",0);}
    private android.os.CancellationSignal cancellation;
    private boolean lockEnabled(){return getSharedPreferences("lock",0).getBoolean("enabled",false);}
    private void unlock(){
        asking=false;unlocked=true;
        web.setVisibility(android.view.View.VISIBLE);
        if(web.getUrl()==null)web.loadUrl(APP_URL);
        else handleAction();
    }
    private void authenticate(){
        if(asking)return;
        if(!lockEnabled()){unlock();return;}
        if(android.os.Build.VERSION.SDK_INT<30){finish();return;}
        try {
            promptForUnlock();
        } catch (GeneralSecurityException | java.io.IOException | RuntimeException e) {
            denyUnlock();
        }
    }

    @android.annotation.TargetApi(30)
    private void promptForUnlock() throws GeneralSecurityException, java.io.IOException {
        // Keep the storage key separate so background reminders and existing records still work.
        String alias = "rutin.screen-auth.v1";
        KeyStore keys = KeyStore.getInstance("AndroidKeyStore");
        keys.load(null);
        if (!keys.containsAlias(alias)) {
            KeyPairGenerator generator = KeyPairGenerator.getInstance("EC", "AndroidKeyStore");
            generator.initialize(new KeyGenParameterSpec.Builder(alias, KeyProperties.PURPOSE_SIGN)
                .setAlgorithmParameterSpec(new java.security.spec.ECGenParameterSpec("secp256r1"))
                .setDigests(KeyProperties.DIGEST_SHA256)
                .setUserAuthenticationRequired(true)
                .setUserAuthenticationParameters(0, KeyProperties.AUTH_BIOMETRIC_STRONG
                    | KeyProperties.AUTH_DEVICE_CREDENTIAL)
                .build());
            generator.generateKeyPair();
        }
        Signature signer = Signature.getInstance("SHA256withECDSA");
        signer.initSign((PrivateKey) keys.getKey(alias, null));
        UnlockProof proof = new UnlockProof(keys.getCertificate(alias).getPublicKey(), signer);
        android.os.CancellationSignal request = new android.os.CancellationSignal();
        cancellation = request;
        asking = true;
        new BiometricPrompt.Builder(this)
            .setTitle("Rutin’i aç")
            .setAllowedAuthenticators(android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_STRONG
                | android.hardware.biometrics.BiometricManager.Authenticators.DEVICE_CREDENTIAL)
            .build().authenticate(new BiometricPrompt.CryptoObject(signer), request, getMainExecutor(),
                new BiometricPrompt.AuthenticationCallback() {
                    @Override public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult result) {
                        if (cancellation != request || isFinishing() || isDestroyed()) return;
                        cancellation = null;
                        try {
                            BiometricPrompt.CryptoObject crypto = result.getCryptoObject();
                            if (crypto != null && proof.verify(crypto.getSignature())) {
                                unlock();
                                return;
                            }
                        } catch (GeneralSecurityException | RuntimeException e) {
                            denyUnlock();
                            return;
                        }
                        denyUnlock();
                    }

                    @Override public void onAuthenticationError(int code, CharSequence message) {
                        if (cancellation != request) return;
                        cancellation = null;
                        asking = false;
                        finish();
                    }
                });
    }

    private void denyUnlock() {
        asking = false;
        cancellation = null;
        Toast.makeText(this, "Cihaz doğrulaması tamamlanamadı.", Toast.LENGTH_LONG).show();
        finish();
    }
    @Override protected void onResume(){
        super.onResume();
        Agenda.refresh(this);
        if(web!=null)web.evaluateJavascript("window.refreshAlarmSettings?.()",null);
        if(!unlocked&&backgroundAt>0&&android.os.SystemClock.elapsedRealtime()-backgroundAt<lockDelay()*1000L)unlock();
        else if(!unlocked)authenticate();
        backgroundAt=0;
    }
    @Override protected void onStop(){
        super.onStop();
        if(lockEnabled()){
            if(unlocked)backgroundAt=android.os.SystemClock.elapsedRealtime();
            unlocked=false;
            web.setVisibility(android.view.View.INVISIBLE);
        }
    }
    @Override protected void onDestroy(){
        android.os.CancellationSignal pending = cancellation;
        cancellation = null;
        if (pending != null) pending.cancel();
        if(printView!=null)printView.destroy();
        if(web!=null)web.destroy();
        store.close();
        super.onDestroy();
    }
    private void handleAction(){
        Intent intent=getIntent();
        if(!unlocked||!"app.rutin.kisisel.COMPLETE".equals(intent.getAction())||intent.getData()==null)return;
        if(!new android.content.ComponentName(this,MainActivity.class).equals(intent.getComponent()))return;
        String key=intent.getData().getSchemeSpecificPart();
        intent.setAction(Intent.ACTION_MAIN);
        if(key==null||key.length()<12)return;
        web.evaluateJavascript("nativeAction("+org.json.JSONObject.quote(key.substring(0,10))+","+org.json.JSONObject.quote(key.substring(11))+")",null);
    }
    @Override protected void onNewIntent(Intent intent){
        super.onNewIntent(intent);
        setIntent(intent);
        if(unlocked)handleAction();
    }
    private void shortcuts(){
        java.util.List<android.content.pm.ShortcutInfo> list=new java.util.ArrayList<>();
        for(String[] pair:new String[][]{{"training","Antrenman"},{"measurements","Ölçümler"},{"stock","Takviyeler"}}){
            list.add(new android.content.pm.ShortcutInfo.Builder(this,pair[0]).setShortLabel(pair[1])
                .setIcon(android.graphics.drawable.Icon.createWithResource(this,R.drawable.rutin))
                .setIntent(new Intent(this,MainActivity.class).setAction(Intent.ACTION_VIEW).putExtra("screen",pair[0])).build());
        }
        try{getSystemService(android.content.pm.ShortcutManager.class).setDynamicShortcuts(list);}catch(Exception ignored){}
    }

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);

        store = new LocalStore(this);
        store.installRetry();
        web = new WebView(this);
        setContentView(web);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setAllowContentAccess(false);
        web.getSettings().setBlockNetworkLoads(true);
        web.getSettings().setSaveFormData(false);

        WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
            .build();
        web.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView view,String url){if(APP_URL.equals(url))handleAction();}
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (APP_URL.equals(request.getUrl().toString())) {
                    return loader.shouldInterceptRequest(request.getUrl());
                }
                return new WebResourceResponse("text/plain", "utf-8", null);
            }

            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !APP_URL.equals(request.getUrl().toString());
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                                                        FileChooserParams params) {
                if (picker != null) picker.onReceiveValue(null);
                picker = callback;
                startActivityForResult(params.createIntent(), IMPORT);
                return true;
            }
        });
        web.addJavascriptInterface(new BackupBridge(), "RutinAndroid");
        web.setVisibility(android.view.View.INVISIBLE);
        if(lockEnabled())getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE);
        shortcuts();
    }

    private String stepDay;
    private int stepHour;
    private boolean sleepMetric;
    void stepsResult(String day,Long count,boolean sleep){
        if(!isDestroyed())web.evaluateJavascript((sleep?"showSleep(":"showSteps(")+org.json.JSONObject.quote(day)+","+count+")",null);
    }
    @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] grants){
        super.onRequestPermissionsResult(code,permissions,grants);
        if(code==5&&android.os.Build.VERSION.SDK_INT>=34&&stepDay!=null){
            if(grants.length>0&&grants[0]==android.content.pm.PackageManager.PERMISSION_GRANTED)Steps.read(this,stepDay,stepHour,sleepMetric);
            else stepsResult(stepDay,null,sleepMetric);
        }
    }
    public final class BackupBridge {
        @JavascriptInterface public boolean testBuild(){return getPackageName().endsWith(".devicetest");}
        @JavascriptInterface public void printReport(String report){
            runOnUiThread(()->{
                if(!unlocked)return;
                if(printView!=null)printView.destroy();
                printView=new WebView(MainActivity.this);
                printView.getSettings().setBlockNetworkLoads(true);
                printView.setWebViewClient(new WebViewClient(){
                    @Override public void onPageFinished(WebView v,String url){
                        if(!unlocked||v!=printView)return;
                        getSystemService(android.print.PrintManager.class).print("Rutin",v.createPrintDocumentAdapter("Rutin"),null);
                    }
                });
                printView.loadDataWithBaseURL(null,"<meta charset=utf-8><pre style='white-space:pre-wrap;font:18px sans-serif'>"+android.text.TextUtils.htmlEncode(report)+"</pre>","text/html","UTF-8",null);
            });
        }
        @JavascriptInterface public long storage(){return getFilesDir().getUsableSpace();}
        @JavascriptInterface public boolean healthAvailable(){return android.os.Build.VERSION.SDK_INT>=34;}
        @JavascriptInterface public void readSteps(String day,int hour,boolean sleep){
            runOnUiThread(()->{
                if(android.os.Build.VERSION.SDK_INT<34)return;
                sleepMetric=sleep;
                String permission=sleep?"android.permission.health.READ_SLEEP":"android.permission.health.READ_STEPS";
                stepDay=day;stepHour=hour;
                if(checkSelfPermission(permission)==android.content.pm.PackageManager.PERMISSION_GRANTED)Steps.read(MainActivity.this,day,hour,sleep);
                else requestPermissions(new String[]{permission},5);
            });
        }
        @JavascriptInterface public String shortcut(){if("android.intent.action.VIEW_PERMISSION_USAGE".equals(getIntent().getAction()))return "privacy";return getIntent().getStringExtra("screen");}
        @JavascriptInterface public boolean locked(){return lockEnabled();}
        @JavascriptInterface public boolean canLock(){return android.os.Build.VERSION.SDK_INT>=30&&getSystemService(android.app.KeyguardManager.class).isDeviceSecure();}
        @JavascriptInterface public void toggleLock(){
            if(!unlocked||!canLock())return;
            boolean enabled=!lockEnabled();
            getSharedPreferences("lock",0).edit().putBoolean("enabled",enabled).apply();
            Agenda.refresh(MainActivity.this);
            runOnUiThread(()->{
                if(enabled)getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE);
                else getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE);
                web.evaluateJavascript("copyStatus()",null);
            });
        }
        @JavascriptInterface public void feedback(boolean complete){
            runOnUiThread(()->web.performHapticFeedback(complete&&android.os.Build.VERSION.SDK_INT>=30
                ? android.view.HapticFeedbackConstants.CONFIRM : android.view.HapticFeedbackConstants.VIRTUAL_KEY));
        }
        @JavascriptInterface public void updateAgenda(String data){Agenda.update(MainActivity.this,data);}
        @JavascriptInterface public boolean notifications(){
            android.app.NotificationManager nm=getSystemService(android.app.NotificationManager.class);
            android.app.NotificationChannel channel=nm.getNotificationChannel("daily");
            return nm.areNotificationsEnabled()&&(channel==null||channel.getImportance()!=android.app.NotificationManager.IMPORTANCE_NONE);
        }
        @JavascriptInterface public String alarmHistory(){return Agenda.history(MainActivity.this);}
        @JavascriptInterface public void clearAlarmHistory(){Agenda.clearHistory(MainActivity.this);}
        @JavascriptInterface public String snoozed(){return Agenda.snoozed(MainActivity.this);}
        @JavascriptInterface public boolean exactAllowed(){return Agenda.exactAllowed(MainActivity.this);}
        @JavascriptInterface public boolean batteryFree(){
            return getSystemService(android.os.PowerManager.class).isIgnoringBatteryOptimizations(getPackageName());
        }
        @JavascriptInterface public void alarmSettings(String screen){
            runOnUiThread(()->{
                Uri pkg=Uri.parse("package:"+getPackageName());
                Intent details=new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS,pkg);
                Intent intent=details;
                if("exact".equals(screen)&&android.os.Build.VERSION.SDK_INT>=31)
                    intent=new Intent(android.provider.Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,pkg);
                if("notifications".equals(screen))
                    intent=new Intent(android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(android.provider.Settings.EXTRA_APP_PACKAGE,getPackageName());
                try{startActivity(intent);}
                catch(android.content.ActivityNotFoundException e){startActivity(details);}
            });
        }
        @JavascriptInterface public void allowNotifications(){
            if(android.os.Build.VERSION.SDK_INT>=33&&checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS)!=android.content.pm.PackageManager.PERMISSION_GRANTED)
                runOnUiThread(()->requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},4));
            else alarmSettings("notifications");
        }
        @JavascriptInterface public boolean rotateKey(){
            String tree=getSharedPreferences("copy",0).getString("tree",null);
            if(tree==null)return false;
            store.folder(Uri.parse(tree));return store.enabled();
        }
        @JavascriptInterface public boolean configure(String config){return store.configure(config);}
        @JavascriptInterface public String wrapLegacy(String id,String data){
            try{return new Vault().lock("legacy-"+id,data);}catch(Exception e){return "";}
        }
        @JavascriptInterface public String unwrapLegacy(String id,String data){
            try{return new Vault().unlock("legacy-"+id,data);}catch(Exception e){return "";}
        }
        @JavascriptInterface public int delay(){return lockDelay();}
        @JavascriptInterface public void setDelay(int seconds){
            if(unlocked&&(seconds==0||seconds==30||seconds==60||seconds==300))getSharedPreferences("lock",0).edit().putInt("delay",seconds).apply();
        }
        @JavascriptInterface public void testAlert(){
            try{
                android.app.NotificationManager nm=getSystemService(android.app.NotificationManager.class);
                nm.createNotificationChannel(new android.app.NotificationChannel("daily","Rutin hatırlatmaları",android.app.NotificationManager.IMPORTANCE_DEFAULT));
                nm.notify(408,new android.app.Notification.Builder(MainActivity.this,"daily").setSmallIcon(android.R.drawable.ic_popup_reminder).setContentTitle("Rutin").setContentText("Deneme bildirimi").setTimeoutAfter(60000).build());
            }catch(Exception ignored){}
        }
        @JavascriptInterface public boolean enabled(){return store.enabled();}
        @JavascriptInterface public void chooseFolder(){
            runOnUiThread(()->startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE)
                .putExtra("android.content.extra.LOCAL_ONLY",true),3));
        }
        @JavascriptInterface public void stopFolder(){store.folder(null);}
        @JavascriptInterface public boolean recover(String data){return store.recover(data);}
        @JavascriptInterface public boolean preserve(String raw){return store.preserve(raw);}
        @JavascriptInterface public String readState(){return store.read();}
        @JavascriptInterface public boolean commit(String old,String next){return store.commit(old,next);}
        @JavascriptInterface public String copies(){return store.history();}
        @JavascriptInterface public String copy(String id){return store.get(id);}
        @JavascriptInterface public String report(boolean verify){return store.report(verify);}
        @JavascriptInterface public void retryCopy(){store.retry();}
        @JavascriptInterface public String status(){return store.status();}
        @JavascriptInterface public void saveImage(String data){exportFile("Rutin-"+System.currentTimeMillis()+".png","image/png",data);}
        @JavascriptInterface public void exportFile(String filename, String type, String contents) {
            runOnUiThread(() -> {
                if (pendingExport != null) return;
                pendingExport = contents;
                image="image/png".equals(type);
                Intent file = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType(image?"image/png":"text/csv".equals(type) ? "text/csv" : "application/json")
                    .putExtra(Intent.EXTRA_TITLE, filename);
                startActivityForResult(file, EXPORT);
            });
        }
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if(request==3 && result==RESULT_OK && data!=null){
            try{
                Uri tree=data.getData();
                getContentResolver().takePersistableUriPermission(tree,Intent.FLAG_GRANT_READ_URI_PERMISSION|Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
                store.folder(tree);
                web.evaluateJavascript("copyStatus()",null);
            }catch(Exception e){Toast.makeText(this,"Klasöre izin alınamadı.",Toast.LENGTH_LONG).show();}
        }
        if (request == IMPORT && picker != null) {
            picker.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            picker = null;
        }
        if (request == EXPORT) {
            if (result == RESULT_OK && data != null && pendingExport != null) {
                try (OutputStream out = getContentResolver().openOutputStream(data.getData())) {
                    if (out == null) throw new IllegalStateException();
                    out.write(image?android.util.Base64.decode(pendingExport,android.util.Base64.DEFAULT):pendingExport.getBytes(StandardCharsets.UTF_8));
                    out.flush();
                    Toast.makeText(this, "Yedek kaydedildi.", Toast.LENGTH_SHORT).show();
                } catch (Exception failure) {
                    Toast.makeText(this, "Dosya kaydedilemedi.", Toast.LENGTH_SHORT).show();
                }
            }
            pendingExport = null;
        }
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript(
            "document.querySelector('dialog[open]') ? (document.querySelector('dialog[open]').close(),true) : Boolean(document.querySelector('.overlay.open')) && (closeSheet(), true)",
            handled -> { if (!"true".equals(handled)) super.onBackPressed(); });
    }
}

package app.rutin.kisisel;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import java.security.*;
import javax.crypto.*;
import javax.crypto.spec.*;
import java.util.Arrays;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;

final class Vault {
    private static final String ALIAS="rutin.v1";
    private final SecretKey testKey;
    Vault(){this(null);}
    Vault(SecretKey injected){testKey=injected;}
    private static synchronized SecretKey device(boolean create)throws Exception{
        KeyStore ks=KeyStore.getInstance("AndroidKeyStore");
        ks.load(null);
        SecretKey key=(SecretKey)ks.getKey(ALIAS,null);
        if(key!=null)return key;
        if(!create)throw new GeneralSecurityException();
        KeyGenerator gen=KeyGenerator.getInstance("AES","AndroidKeyStore");
        gen.init(new KeyGenParameterSpec.Builder(ALIAS,KeyProperties.PURPOSE_ENCRYPT|KeyProperties.PURPOSE_DECRYPT)
            .setKeySize(256).setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build());
        return gen.generateKey();
    }
    static String b64(byte[] b){return Base64.encodeToString(b,Base64.NO_WRAP);}
    static byte[] decode(String s){return Base64.decode(s,Base64.NO_WRAP);}
    byte[] seal(String scope,byte[] raw)throws Exception{
        Cipher c=Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.ENCRYPT_MODE,testKey!=null?testKey:device(true));
        c.updateAAD(scope.getBytes(StandardCharsets.UTF_8));
        byte[] iv=c.getIV(),body=c.doFinal(raw);
        if(iv.length!=12)throw new GeneralSecurityException();
        byte[] out=Arrays.copyOf(iv,12+body.length);
        System.arraycopy(body,0,out,12,body.length);
        return out;
    }
    byte[] open(String scope,byte[] data)throws Exception{
        if(data.length<28)throw new GeneralSecurityException();
        Cipher c=Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.DECRYPT_MODE,testKey!=null?testKey:device(false),new GCMParameterSpec(128,Arrays.copyOf(data,12)));
        c.updateAAD(scope.getBytes(StandardCharsets.UTF_8));
        return c.doFinal(data,12,data.length-12);
    }
    String lock(String scope,String raw)throws Exception{
        byte[] b=raw.getBytes(StandardCharsets.UTF_8),cipher=seal(scope,b);
        if(!Arrays.equals(b,open(scope,cipher)))throw new GeneralSecurityException();
        return b64(cipher);
    }
    String unlock(String scope,String cipher)throws Exception{
        return new String(open(scope,decode(cipher)),StandardCharsets.UTF_8);
    }
    static byte[] portable(String config,String raw)throws Exception{
        JSONObject key=new JSONObject(config);
        byte[] material=decode(key.getString("key"));
        if(material.length!=32||decode(key.getString("salt")).length!=16)throw new GeneralSecurityException();
        SecretKeySpec secret=new SecretKeySpec(material,"AES");
        Arrays.fill(material,(byte)0);
        Cipher c=Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.ENCRYPT_MODE,secret);
        byte[] bytes=("{\"format\":\"rutin-backup-v1\",\"data\":"+raw+"}").getBytes(StandardCharsets.UTF_8);
        byte[] payload=c.doFinal(bytes),iv=c.getIV();
        c.init(Cipher.DECRYPT_MODE,secret,new GCMParameterSpec(128,iv));
        if(!Arrays.equals(bytes,c.doFinal(payload)))throw new GeneralSecurityException();
        return new JSONObject().put("format","rutin-locked-v1").put("salt",key.getString("salt"))
            .put("iv",b64(iv)).put("payload",b64(payload)).toString().getBytes(StandardCharsets.UTF_8);
    }
}

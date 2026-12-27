package app.rutin.kisisel;

import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.security.Signature;
import org.junit.Test;
import static org.junit.Assert.*;

public class UnlockProofTest {
    private KeyPair keyPair() throws Exception {
        KeyPairGenerator generator = KeyPairGenerator.getInstance("EC");
        generator.initialize(256);
        return generator.generateKeyPair();
    }

    private Signature signer(KeyPair pair) throws Exception {
        Signature signature = Signature.getInstance("SHA256withECDSA");
        signature.initSign(pair.getPrivate());
        return signature;
    }

    @Test public void acceptsOnlyTheCurrentOperationOnce() throws Exception {
        KeyPair pair = keyPair();
        Signature operation = signer(pair);
        UnlockProof proof = new UnlockProof(pair.getPublic(), operation);
        assertFalse(proof.verify(null));
        assertFalse(proof.verify(signer(pair)));
        assertTrue(proof.verify(operation));
        assertFalse(proof.verify(operation));
    }

    @Test public void rejectsWrongKey() throws Exception {
        Signature operation = signer(keyPair());
        UnlockProof proof = new UnlockProof(keyPair().getPublic(), operation);
        assertFalse(proof.verify(operation));
    }
}

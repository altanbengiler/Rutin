package app.rutin.kisisel;

import java.security.GeneralSecurityException;
import java.security.PublicKey;
import java.security.SecureRandom;
import java.security.Signature;

final class UnlockProof {
    private final byte[] challenge = new byte[32];
    private final PublicKey publicKey;
    private final Signature signer;
    private boolean used;

    UnlockProof(PublicKey publicKey, Signature signer) {
        this.publicKey = publicKey;
        this.signer = signer;
        new SecureRandom().nextBytes(challenge);
    }

    boolean verify(Signature authenticated) throws GeneralSecurityException {
        if (used || authenticated == null || authenticated != signer) return false;
        used = true;
        authenticated.update(challenge);
        byte[] proof = authenticated.sign();
        Signature verifier = Signature.getInstance("SHA256withECDSA");
        verifier.initVerify(publicKey);
        verifier.update(challenge);
        return verifier.verify(proof);
    }
}

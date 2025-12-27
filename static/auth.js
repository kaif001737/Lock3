function randomBuffer() {
    return crypto.getRandomValues(new Uint8Array(32));
}

/* ---------- REGISTER FINGERPRINT (ONE TIME) ---------- */
async function registerFingerprint() {
    if (!window.PublicKeyCredential) {
        alert("WebAuthn not supported on this browser");
        return;
    }

    const publicKey = {
        challenge: randomBuffer(),
        rp: { name: "Fingerprint Auth App" },
        user: {
            id: randomBuffer(),
            name: "user@fpauth.com",
            displayName: "Fingerprint User"
        },
        pubKeyCredParams: [
            { type: "public-key", alg: -7 } // ES256
        ],
        authenticatorSelection: {
            authenticatorAttachment: "platform",
            userVerification: "required"
        },
        timeout: 60000,
        attestation: "none"
    };

    try {
        await navigator.credentials.create({ publicKey });
        alert("✅ Fingerprint registered successfully!\nNow use Login with Fingerprint.");
    } catch (err) {
        alert("❌ Fingerprint registration failed");
        console.error(err);
    }
}

/* ---------- LOGIN WITH FINGERPRINT ---------- */
async function startFingerprintAuth() {
    if (!window.PublicKeyCredential ||
        !PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable) {
        alert("Fingerprint authentication not supported");
        return;
    }

    const available =
        await PublicKeyCredential
            .isUserVerifyingPlatformAuthenticatorAvailable();

    if (!available) {
        alert("No Fingerprint Scanner / platform authenticator available");
        return;
    }

    const publicKey = {
        challenge: randomBuffer(),
        userVerification: "required",
        timeout: 60000
    };

    try {
        await navigator.credentials.get({ publicKey });

        const response = await fetch("/auth-success", {
            method: "POST"
        });

        const data = await response.json();
        if (data.status === "ok") {
            window.location.href = "/success";
        }
    } catch (err) {
        alert("❌ Fingerprint authentication failed or cancelled");
        console.error(err);
    }
}

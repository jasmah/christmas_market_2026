// Client-side AES-256-GCM + PBKDF2-SHA256 Family Login Gate
// Neither username, password, nor plaintext itinerary are stored in public source files.

(function () {
  const PAYLOAD_URL = "./encrypted_payload.json";
  const LOCAL_KEY_STORAGE = "xmas2026_derived_aes_key";
  const SESSION_KEY_STORAGE = "xmas2026_derived_aes_key_session";

  let cachedEnvelope = null;

  function base64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  function bytesToBase64(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin);
  }

  async function fetchEnvelope() {
    if (cachedEnvelope) return cachedEnvelope;
    const res = await fetch(`${PAYLOAD_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Could not load encrypted guide (HTTP ${res.status}).`);
    }
    cachedEnvelope = await res.json();
    return cachedEnvelope;
  }

  async function deriveAesKey(username, password, saltBytes, iterations) {
    const normalizedUser = username.trim().toLowerCase();
    const encoder = new TextEncoder();
    const baseKey = await crypto.subtle.importKey(
      "raw",
      encoder.encode(`${normalizedUser}:${password}`),
      { name: "PBKDF2" },
      false,
      ["deriveKey"]
    );

    return crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: saltBytes,
        iterations,
        hash: "SHA-256"
      },
      baseKey,
      { name: "AES-GCM", length: 256 },
      true,
      ["decrypt"]
    );
  }

  async function importRawAesKey(rawB64) {
    const rawBytes = base64ToBytes(rawB64);
    return crypto.subtle.importKey(
      "raw",
      rawBytes,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );
  }

  async function decryptWithKey(aesKey, envelope) {
    const iv = base64ToBytes(envelope.iv);
    const cipherBytes = base64ToBytes(envelope.data);
    const decryptedBuffer = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      aesKey,
      cipherBytes
    );
    const decodedText = new TextDecoder().decode(decryptedBuffer);
    return JSON.parse(decodedText);
  }

  function injectSignOutButtons() {
    const signOutHandler = () => {
      try {
        localStorage.removeItem(LOCAL_KEY_STORAGE);
        sessionStorage.removeItem(SESSION_KEY_STORAGE);
      } catch (e) {}
      window.location.reload();
    };

    // Desktop navbar Sign Out button
    const desktopNav = document.getElementById("primary-nav-links");
    if (desktopNav && !document.getElementById("btn-sign-out-desktop")) {
      const li = document.createElement("li");
      li.className = "nav-signout-item";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btn-sign-out-desktop";
      btn.className = "btn-signout";
      btn.textContent = "🔒 Lock";
      btn.title = "Sign out and lock the family guide";
      btn.addEventListener("click", signOutHandler);
      li.appendChild(btn);
      desktopNav.appendChild(li);
    }

    // Mobile top header Sign Out button
    const mobileActions = document.querySelector(".nav-mobile-actions");
    if (mobileActions && !document.getElementById("btn-sign-out-mobile")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btn-sign-out-mobile";
      btn.className = "btn-signout btn-signout-mobile";
      btn.textContent = "🔒";
      btn.setAttribute("aria-label", "Lock and sign out");
      btn.title = "Sign out and lock";
      btn.addEventListener("click", signOutHandler);
      mobileActions.insertBefore(btn, mobileActions.firstChild);
    }
  }

  function mountDecryptedSite(payload) {
    if (payload.title) {
      document.title = payload.title;
    }

    document.body.classList.remove("auth-locked");
    document.body.innerHTML = payload.bodyHtml;

    injectSignOutButtons();

    // Execute decrypted application script
    const scriptEl = document.createElement("script");
    scriptEl.textContent = payload.appScript;
    document.body.appendChild(scriptEl);

    // If URL has a hash anchor (e.g. #maps-section), scroll to it smoothly after render
    if (window.location.hash && window.location.hash.length > 1) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 180);
      }
    }
  }

  function showError(msg) {
    const el = document.getElementById("auth-error");
    if (el) {
      el.textContent = msg;
      el.style.display = msg ? "block" : "none";
    }
  }

  function setLoading(isLoading) {
    const btn = document.getElementById("auth-submit-btn");
    if (btn) {
      btn.disabled = isLoading;
      btn.textContent = isLoading ? "⏳ Decrypting Guide…" : "🔓 Unlock Family Guide";
    }
  }

  async function tryAutoUnlock() {
    let savedKeyB64 = null;
    try {
      savedKeyB64 = sessionStorage.getItem(SESSION_KEY_STORAGE) || localStorage.getItem(LOCAL_KEY_STORAGE);
    } catch (e) {}

    if (!savedKeyB64) return false;

    try {
      setLoading(true);
      const envelope = await fetchEnvelope();
      const aesKey = await importRawAesKey(savedKeyB64);
      const payload = await decryptWithKey(aesKey, envelope);
      mountDecryptedSite(payload);
      return true;
    } catch (e) {
      // Stored key is stale (e.g. password was rotated) — clear it and show login form
      try {
        localStorage.removeItem(LOCAL_KEY_STORAGE);
        sessionStorage.removeItem(SESSION_KEY_STORAGE);
      } catch (err) {}
      setLoading(false);
      return false;
    }
  }

  document.addEventListener("DOMContentLoaded", async () => {
    if (!window.crypto || !window.crypto.subtle) {
      showError("Secure HTTPS connection is required for decryption. Please open via https://jasmah.github.io/christmas_market_2026/");
      return;
    }

    // Password visibility toggle
    const pwdInput = document.getElementById("auth-password");
    const toggleBtn = document.getElementById("toggle-password-btn");
    if (pwdInput && toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const isHidden = pwdInput.type === "password";
        pwdInput.type = isHidden ? "text" : "password";
        toggleBtn.textContent = isHidden ? "🙈" : "👁️";
        toggleBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
        toggleBtn.setAttribute("aria-pressed", isHidden ? "true" : "false");
      });
    }

    // Try automatic unlock if user previously signed in on this device
    const unlocked = await tryAutoUnlock();
    if (unlocked) return;

    const form = document.getElementById("family-login-form");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      showError("");

      const userEl = document.getElementById("auth-username");
      const passEl = document.getElementById("auth-password");
      const rememberEl = document.getElementById("auth-remember");

      const username = userEl ? userEl.value : "";
      const password = passEl ? passEl.value : "";
      const remember = rememberEl ? rememberEl.checked : false;

      if (!username.trim() || !password) {
        showError("Please enter both the family username and password.");
        return;
      }

      setLoading(true);
      try {
        const envelope = await fetchEnvelope();
        const saltBytes = base64ToBytes(envelope.salt);
        const aesKey = await deriveAesKey(username, password, saltBytes, envelope.iterations);
        const payload = await decryptWithKey(aesKey, envelope);

        // Save derived raw key (not plaintext password) for convenient reload on family phones
        try {
          const rawKey = new Uint8Array(await crypto.subtle.exportKey("raw", aesKey));
          const keyB64 = bytesToBase64(rawKey);
          if (remember) {
            localStorage.setItem(LOCAL_KEY_STORAGE, keyB64);
            sessionStorage.removeItem(SESSION_KEY_STORAGE);
          } else {
            sessionStorage.setItem(SESSION_KEY_STORAGE, keyB64);
            localStorage.removeItem(LOCAL_KEY_STORAGE);
          }
        } catch (storageErr) {}

        mountDecryptedSite(payload);
      } catch (err) {
        setLoading(false);
        showError("Incorrect username or password. Please check and try again.");
        if (passEl) {
          passEl.focus();
          passEl.select();
        }
      }
    });
  });
})();

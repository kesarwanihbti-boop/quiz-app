const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID
};

const FIREBASE_APP_URL = "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
const FIREBASE_AUTH_URL = "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

let firebaseModulesPromise;
let app;
let auth;
let recaptchaVerifier;

export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId
  );
}

async function loadFirebaseModules() {
  if (!firebaseModulesPromise) {
    firebaseModulesPromise = Promise.all([
      import(/* @vite-ignore */ FIREBASE_APP_URL),
      import(/* @vite-ignore */ FIREBASE_AUTH_URL)
    ]).then(([appModule, authModule]) => ({ appModule, authModule }));
  }

  return firebaseModulesPromise;
}

export async function getFirebaseAuth() {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured. Add your VITE_FIREBASE_* values to quiz-react/.env.");
  }

  const { appModule, authModule } = await loadFirebaseModules();

  if (!app) {
    app = appModule.initializeApp(firebaseConfig);
  }

  if (!auth) {
    auth = authModule.getAuth(app);
  }

  return { auth, authModule };
}

export function normalizePhoneNumber(value) {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, "");

  if (trimmed.startsWith("+")) return trimmed.replace(/\s/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length > 10) return `+${digits}`;

  return trimmed;
}

export async function signInWithGoogle() {
  const { auth, authModule } = await getFirebaseAuth();
  const provider = new authModule.GoogleAuthProvider();
  return authModule.signInWithPopup(auth, provider);
}

export async function sendPhoneOtp(phoneNumber, containerId = "firebase-recaptcha-container") {
  const { auth, authModule } = await getFirebaseAuth();

  if (!recaptchaVerifier) {
    recaptchaVerifier = new authModule.RecaptchaVerifier(auth, containerId, {
      size: "invisible"
    });
  }

  return authModule.signInWithPhoneNumber(auth, normalizePhoneNumber(phoneNumber), recaptchaVerifier);
}

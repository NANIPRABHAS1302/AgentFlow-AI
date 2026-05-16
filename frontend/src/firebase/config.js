/**
 * Firebase Config — Safe No-Op Module
 * 
 * AuthContext uses demo-mode local auth (localStorage-based).
 * Firebase is not required for the current auth flow.
 * 
 * To enable real Firebase auth:
 * 1. Create a Firebase project at https://console.firebase.google.com
 * 2. Replace the placeholder values below with your real config
 * 3. Update AuthContext.jsx to use Firebase auth methods
 */

// Placeholder config — will not initialize if keys are placeholders
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "",
};

// Only initialize Firebase if a real API key is provided
const hasValidConfig = firebaseConfig.apiKey && 
  !firebaseConfig.apiKey.includes("YOUR_") && 
  firebaseConfig.apiKey.length > 10;

let auth = null;
let googleProvider = null;
let githubProvider = null;

if (hasValidConfig) {
  try {
    const { initializeApp } = await import('firebase/app');
    const { getAuth, GoogleAuthProvider, GithubAuthProvider } = await import('firebase/auth');
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    githubProvider = new GithubAuthProvider();
  } catch (e) {
    console.warn('[AgentFlow] Firebase initialization skipped:', e.message);
  }
} else {
  console.info('[AgentFlow] Firebase not configured — using demo auth mode.');
}

export { auth, googleProvider, githubProvider };

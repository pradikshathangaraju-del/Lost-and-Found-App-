// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
apiKey: "AIzaSyDU38N0AW4y4iS7gKAoFGBHXkYd3SaQkGc",
  authDomain: "lost-and-found-app-ce02a.firebaseapp.com",
  projectId: "lost-and-found-app-ce02a",
  storageBucket: "lost-and-found-app-ce02a.firebasestorage.app",
  messagingSenderId: "329450172887",
  appId: "1:329450172887:web:34000e1d14402a1cf35b92",
  measurementId: "G-3SKKLQS5WY"
};



// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;

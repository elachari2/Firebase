
import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

// Configuration POUR ÉMULATEURS LOCAUX
const firebaseConfig = {
  apiKey: "demo-local",
  authDomain: "local.firebaseapp.com",
  projectId: "demo-local-project",
  storageBucket: "local.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:local"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);

// Services
const auth = getAuth(app);
const db = getFirestore(app);

// 🔥 CONNEXION AUX ÉMULATEURS LOCAUX
if (__DEV__) {
  console.log("🚀 Mode développement - Connexion aux émulateurs");
  
  // Authentication sur 127.0.0.1:9099
  connectAuthEmulator(auth, "http://127.0.0.1:9099");
  console.log("✅ Auth Emulator: http://127.0.0.1:9099");
  
  // Firestore sur 127.0.0.1:8080
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  console.log("✅ Firestore Emulator: http://127.0.0.1:8080");
  
  console.log("📊 Interface: http://127.0.0.1:4000");
}

export { auth, db };
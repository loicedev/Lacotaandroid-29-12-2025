import { initializeApp, getApps, getApp } from "firebase/app";
import { 
  initializeAuth, 
  getAuth, 
  onAuthStateChanged, 
  User,
  GoogleAuthProvider,
  signInWithCredential
} from "firebase/auth";
// @react-native-async-storage/async-storage permet de garder la session active
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getReactNativePersistence } from 'firebase/auth/react-native';

// ✅ Ta config Firebase (identique)
const firebaseConfig = {
  apiKey: "AIzaSyAY37wQDbs-0glpEtiTpSBQQpQHTcVjL0U",
  authDomain: "la-cota-1dd47.firebaseapp.com",
  projectId: "la-cota-1dd47",
  storageBucket: "la-cota-1dd47.firebasestorage.app",
  messagingSenderId: "422712993887",
  appId: "1:422712993887:web:10d7e281e10208092053ea",
};

// ✅ Initialisation compatible Mobile
export function getFirebaseApp() {
  if (getApps().length) return getApp();
  return initializeApp(firebaseConfig);
}

// ✅ Auth avec persistance (Spécifique React Native)
export function getFirebaseAuth() {
  const app = getFirebaseApp();
  // On utilise initializeAuth avec la persistance React Native au lieu de getAuth() simple
  // Cela évite les bugs de déconnexion sur Android/iOS
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage)
    });
  } catch (e) {
    // Si déjà initialisé, on retourne l'instance existante
    return getAuth(app);
  }
}

// ✅ Suivi Auth
export function listenFirebaseAuthState(callback: (user: User | null) => void) {
  const auth = getFirebaseAuth();
  return onAuthStateChanged(auth, callback);
}

// ⚠️ NOTE POUR L'AUTH TÉLÉPHONE & GOOGLE SUR MOBILE :
// Sur mobile, on ne peut pas utiliser signInWithPopup (c'est pour le web).
// Pour Google, on utilisera "expo-auth-session" plus tard.
// Pour le Téléphone, on utilisera un composant FirebaseRecaptchaVerifierModal dans l'UI.
// Je laisse ces fonctions en attente pour l'instant pour ne pas faire crasher l'app.
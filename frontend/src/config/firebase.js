// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyD-i1YWtuewngT7geJ_7eMA9UFaXD86o5k',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'virtual-stylist-ac44a.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'virtual-stylist-ac44a',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'virtual-stylist-ac44a.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '362435675548',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:362435675548:web:adf2ee002dff034a4d3459',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-KYVYSR0DBB',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

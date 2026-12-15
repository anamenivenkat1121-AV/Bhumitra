import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signInAnonymously, signOut, onAuthStateChanged, User } from "firebase/auth";

import firebaseConfigJson from "../../firebase-applet-config.json";

const firebaseConfig = {
  apiKey: firebaseConfigJson.apiKey,
  authDomain: firebaseConfigJson.authDomain,
  projectId: firebaseConfigJson.projectId,
  storageBucket: firebaseConfigJson.storageBucket,
  messagingSenderId: firebaseConfigJson.messagingSenderId,
  appId: firebaseConfigJson.appId,
  measurementId: firebaseConfigJson.measurementId || undefined
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Lazy getter for Firestore to prevent blocking the main thread during initial app boot
let _firestoreDb: any = null;
export async function getFirestoreDb() {
  if (!_firestoreDb) {
    const { getFirestore } = await import("firebase/firestore");
    _firestoreDb = getFirestore(app, firebaseConfigJson.firestoreDatabaseId || "(default)");
  }
  return _firestoreDb;
}

export {
  signInWithPopup,
  signInWithRedirect,
  signInAnonymously,
  signOut,
  onAuthStateChanged,
};
export type { User };

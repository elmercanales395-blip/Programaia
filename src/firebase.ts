import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// This will be populated once you accept the Firebase terms
const firebaseConfig = {
  apiKey: "PENDING",
  authDomain: "PENDING",
  projectId: "PENDING",
  storageBucket: "PENDING",
  messagingSenderId: "PENDING",
  appId: "PENDING"
};

// Placeholder initialization to prevent build errors
// Real config will be injected into firebase-applet-config.json
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

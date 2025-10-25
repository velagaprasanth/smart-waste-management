// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyA4S8gZhOLCNci41UiPvYX00KuQBBh-mmU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "smart-waste-management-c7afb.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "smart-waste-management-c7afb",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "smart-waste-management-c7afb.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "682872289757",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:682872289757:web:44f40c5f2fa09d3f889e34",
  measurementId: "G-0N1E4KM4E2",
  // Add Realtime Database URL
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || "https://smart-waste-management-c7afb-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Realtime Database and get a reference to the service
export const realtimeDb = getDatabase(app);

export default app;
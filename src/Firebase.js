// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC4F4fPA01oaA_-KQrwdhhMhnKjJ30xxMA",
  authDomain: "examen-uwu-web.firebaseapp.com",
  projectId: "examen-uwu-web",
  storageBucket: "examen-uwu-web.firebasestorage.app",
  messagingSenderId: "211790418555",
  appId: "1:211790418555:web:4616c01361ef26ecd948de",
  measurementId: "G-H3KY6370PY"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Firestore (tu base de datos)
const db = getFirestore(app);

// Analytics es opcional y solo funciona en navegador (https/localhost)
let analytics = null;
try {
  if (typeof window !== "undefined") {
    analytics = getAnalytics(app);
  }
} catch (_) {
  // si no está soportado, lo ignoramos
}

export { db, analytics };

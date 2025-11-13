import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; import { getFirestore } from "firebase/firestore";
//import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAlLra2nf38IR26MJeKldP2Vj4IZhl9b80",
  authDomain: "prep-ai-3c80c.firebaseapp.com",
  projectId: "prep-ai-3c80c",
  storageBucket: "prep-ai-3c80c.firebasestorage.app",
  messagingSenderId: "776987475445",
  appId: "1:776987475445:web:b8a1cf0e00b9dfd409f4bc",
  measurementId: "G-VWWCL1HM5H"
};
// // Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);

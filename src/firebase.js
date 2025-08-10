import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBLdqsNTLWWprHwD3YF8okDGsPz2cDyFaQ",
  authDomain: "dog-protection-app.firebaseapp.com",
  projectId: "dog-protection-app",
  storageBucket: "dog-protection-app.appspot.com", // corrected here
  messagingSenderId: "527538048714",
  appId: "1:527538048714:web:e1fcf8a8083402e103ee33"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };


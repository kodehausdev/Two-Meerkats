// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA2Q0RUVmuP_Dz1iBm4G2p7uEJX8BCMlgI",
  authDomain: "two-meerkats.firebaseapp.com",
  projectId: "two-meerkats",
  storageBucket: "two-meerkats.firebasestorage.app",
  messagingSenderId: "899878041495",
  appId: "1:899878041495:web:ce62a8b3e7a7960d43b6d2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);
const storage = getStorage(app);

export { app, firestore, storage };

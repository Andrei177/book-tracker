// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBNHv8SKhX-qlDb8ZgD8GVBHDP6MKy_u20",
  authDomain: "andre-f2193.firebaseapp.com",
  projectId: "andre-f2193",
  storageBucket: "andre-f2193.firebasestorage.app",
  messagingSenderId: "292978025015",
  appId: "1:292978025015:web:147611903e3cf3fb7415b2",
  measurementId: "G-B5K62Q63B3",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

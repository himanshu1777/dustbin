// For Firebase JS SDK v7.20.0 and later, measurementId is optional
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyALL8gI0jrBE76UniRH-nWi7YgAB9MzS9w",
  authDomain: "my-dustbin-85699.firebaseapp.com",
  projectId: "my-dustbin-85699",
  storageBucket: "my-dustbin-85699.firebasestorage.app",
  messagingSenderId: "589931414179",
  appId: "1:589931414179:web:a439a6056f3813230cf516",
  measurementId: "G-P69NQR5NPE"
};

// Firebase initialize karo
const app = initializeApp(firebaseConfig);

// Authentication service initialize karo
export const auth = getAuth(app);
export const db = getFirestore(app);
console.log("Firebase connected successfully!");
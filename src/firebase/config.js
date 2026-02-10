// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAsqxf6eynOtym7o94OIhkgRA0sY2WcZIw",
  authDomain: "todos-8d8f6.firebaseapp.com",
  projectId: "todos-8d8f6",
  storageBucket: "todos-8d8f6.firebasestorage.app",
  messagingSenderId: "538755446310",
  appId: "1:538755446310:web:d255b862b7cc8cb3f258e7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// auth
export const auth = getAuth();

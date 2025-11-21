// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBTNoPTMqD7oNNfxxXTVyrotLTDbU0EjZk",
  authDomain: "registr-580f8.firebaseapp.com",
  projectId: "registr-580f8",
  storageBucket: "registr-580f8.firebasestorage.app",
  messagingSenderId: "1070628305038",
  appId: "1:1070628305038:web:555e770aee909ec9a5b1df",
  measurementId: "G-60E4T8VBQZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
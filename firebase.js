// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAYLN9eA9CzD1AQ-fUVGrHuYkNs1tDAPP4",
  authDomain: "quiz-d8cd7.firebaseapp.com",
  projectId: "quiz-d8cd7",
  storageBucket: "quiz-d8cd7.firebasestorage.app",
  messagingSenderId: "799086632549",
  appId: "1:799086632549:web:de5e5658232758edef308c",
  measurementId: "G-BWQQWWB67E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
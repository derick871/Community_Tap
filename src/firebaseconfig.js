// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAbyBcG25PxJJhLPbrrZdflULZ2RcIG2Ug",
  authDomain: "reactproject-a66d3.firebaseapp.com",
  projectId: "reactproject-a66d3",
  storageBucket: "reactproject-a66d3.firebasestorage.app",
  messagingSenderId: "847983672466",
  appId: "1:847983672466:web:ebe4610e40c6bc610a3a4b",
  measurementId: "G-N7ZPYM9RRM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
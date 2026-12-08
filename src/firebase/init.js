// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBrGdu0oAlPwYegs7VJ3PFnPJ5bl5pjcA8",
  authDomain: "project-1-f0331.firebaseapp.com",
  projectId: "project-1-f0331",
  storageBucket: "project-1-f0331.firebasestorage.app",
  messagingSenderId: "839383256400",
  appId: "1:839383256400:web:685d7589f4850801dff055"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();
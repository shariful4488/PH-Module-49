// danger
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBn9HR23_BvahUnnWvHGZzWnnt92iuoCuo",
  authDomain: "react-firebase-authentrigation.firebaseapp.com",
  projectId: "react-firebase-authentrigation",
  storageBucket: "react-firebase-authentrigation.firebasestorage.app",
  messagingSenderId: "662596314453",
  appId: "1:662596314453:web:4a1594ab915b79a9df7bdc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth =getAuth(app)
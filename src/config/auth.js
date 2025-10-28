// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBqC0vd2fBVBo5mqUbxN73g1wQOfCAh7M8",
  authDomain: "signup-93783.firebaseapp.com",
  projectId: "signup-93783",
  storageBucket: "signup-93783.firebasestorage.app",
  messagingSenderId: "299855327527",
  appId: "1:299855327527:web:ba9dbbcd7588b51f03f902",
  measurementId: "G-8FW3ZPHCTL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
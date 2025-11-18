// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAPdUXrro6xRq5jgxsOWKQnZBjkN3ALfvU",
  authDomain: "vetri-project.firebaseapp.com",
  databaseURL: "https://vetri-project-default-rtdb.firebaseio.com",
  projectId: "vetri-project",
  storageBucket: "vetri-project.firebasestorage.app",
  messagingSenderId: "164892107626",
  appId: "1:164892107626:web:0e9b6aca29c7146d247b13",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database and get a reference to the service
export const database = getDatabase(app);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

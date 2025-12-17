// Import the functions you need from the SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Load the configuration from the separate file
// NOTE: In a real-world scenario, this config would be loaded from a secure source or environment variables.
// For this project, we'll assume the config is available globally or imported.
// Since we are using ES modules, we will define the config here for simplicity and direct import.
const firebaseConfig = {
  apiKey: "AIzaSyAm6yVws7NPlCrRl-0t7GfjKNuf4i_9ZBI",
  authDomain: "solutions-5fd9c.firebaseapp.com",
  projectId: "solutions-5fd9c",
  storageBucket: "solutions-5fd9c.firebasestorage.app",
  messagingSenderId: "194104754498",
  appId: "1:194104754498:web:ef6fb2adc4e95021e408db"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

console.log("Firebase and Firestore initialized.");

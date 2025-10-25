
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration for your Vertex AI Studio app
const firebaseConfig = {
  apiKey: "AIzaSyD7xkq-FaGqR_BhP4HnT0eKxD5zOXvBY9I",
  authDomain: "cs-poc-3ahre1iyegozwlw2ffahafz.firebaseapp.com",
  projectId: "cs-poc-3ahre1iyegozwlw2ffahafz",
  storageBucket: "cs-poc-3ahre1iyegozwlw2ffahafz.appspot.com",
  messagingSenderId: "1090482374745",
  appId: "1:1090482374745:web:5df83932be1038b22cbf17",
};

// Initialize Firebase and Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

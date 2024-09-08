
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDeSkpNFjHG_7RoIzicS1sT9VgLK4nWKUs",
  authDomain: "learniverse-7a46b.firebaseapp.com",
  projectId: "learniverse-7a46b",
  storageBucket: "learniverse-7a46b.appspot.com",
  messagingSenderId: "772344867749",
  appId: "1:772344867749:web:33c9849b25e9742060564c",
  measurementId: "G-0WJMKT0B55"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const database = getDatabase(app);

export { app, auth, analytics, database };
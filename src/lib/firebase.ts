
import { initializeApp, getApp, getApps } from "firebase/app";

const firebaseConfig = {
  "projectId": "studio-2963683150-b36b2",
  "appId": "1:136600463243:web:f62a7e90ba95b3d17bb18e",
  "storageBucket": "studio-2963683150-b36b2.firebasestorage.app",
  "apiKey": "AIzaSyDWYDqBXI6YRKMxoI4-YaxI5vmk14q6B9A",
  "authDomain": "studio-2963683150-b36b2.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "136600463243"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };

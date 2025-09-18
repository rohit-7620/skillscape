
import { initializeApp, getApp, getApps } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDWYDqBXI6YRKMxoI4-YaxI5vmk14q6B9A",
  authDomain: "studio-2963683150-b36b2.firebaseapp.com",
  projectId: "studio-2963683150-b36b2",
  storageBucket: "studio-2963683150-b36b2.firebasestorage.app",
  messagingSenderId: "136600463243",
  appId: "1:136600463243:web:f62a7e90ba95b3d17bb18e"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };

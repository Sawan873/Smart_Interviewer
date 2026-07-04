
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "smartiq-2f7d8.firebaseapp.com",
  projectId: "smartiq-2f7d8",
  storageBucket: "smartiq-2f7d8.firebasestorage.app",
  messagingSenderId: "1005239001112",
  appId: "1:1005239001112:web:6a428dbc7aab27289da36d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export {auth, provider};

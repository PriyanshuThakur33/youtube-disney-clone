import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB70ZHCg46xlX96NFUU-IITb0ZpjgfN1tk",
  authDomain: "disneyplus-clone-7e170.firebaseapp.com",
  projectId: "disneyplus-clone-7e170",
  storageBucket: "disneyplus-clone-7e170.firebasestorage.app",
  messagingSenderId: "642440371487",
  appId: "1:642440371487:web:7466e7e9e947d57863a42a",
  measurementId: "G-3VWJT6ZP37"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const storage = getStorage(app);

export { auth, provider, storage };
export default db;

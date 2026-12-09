import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB9USxTI6E4yNWxg09ZuAB7-yG2HuDuFEQ",
  authDomain: "curso-react-ab233.firebaseapp.com",
  projectId: "curso-react-ab233",
  storageBucket: "curso-react-ab233.firebasestorage.app",
  messagingSenderId: "1029240039892",
  appId: "1:1029240039892:web:11bc68f854819da6c28e41"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
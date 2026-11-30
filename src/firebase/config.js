import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAlVA_yNx7prc8o8V6l3MA-yNHWupjg28s",
  authDomain: "challenge-07-54384.firebaseapp.com",
  databaseURL: "https://challenge-07-54384-default-rtdb.firebaseio.com",
  projectId: "challenge-07-54384",
  storageBucket: "challenge-07-54384.firebasestorage.app",
  messagingSenderId: "307150199689",
  appId: "1:307150199689:web:4f31ce5b12d777a1f49f58",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

export { app, auth, db };
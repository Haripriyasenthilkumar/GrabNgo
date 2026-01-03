// src/firebase/firebase.js

import { initializeApp } from "firebase/app";
import { initializeFirestore, persistentLocalCache } from "firebase/firestore"; // 🔄 replace getFirestore here
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD4-d5D3k2sdsM7q-uGO0h-7PvdSxKvUh8",
  authDomain: "grabngo-54.firebaseapp.com",
  projectId: "grabngo-54",
  storageBucket: "grabngo-54.firebasestorage.app",
  messagingSenderId: "1038155796316",
  appId: "1:1038155796316:web:c2296a5fda18ca6f78bb99",
  measurementId: "G-TGENFC7CCL"
};

const app = initializeApp(firebaseConfig);

//  Explicit Firestore initialization without persistent cache
const db = initializeFirestore(app, {
  localCache: persistentLocalCache(/* disable caching by leaving this blank */),
});

const auth = getAuth(app);

export { db, auth };

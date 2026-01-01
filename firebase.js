// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAezZu8ZtdY8AMsIe8L3OigVbJhy5G88Yk",
  authDomain: "codetech-studio.firebaseapp.com",
  projectId: "codetech-studio",
  appId: "1:303002072010:web:e094c597ee647858731533"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
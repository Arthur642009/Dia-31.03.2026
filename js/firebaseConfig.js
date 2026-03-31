import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDEUyYyxUTNIpHF5OfAmg71HAz27KTysVQ",
  authDomain: "projeto-firebase-20092.firebaseapp.com",
  databaseURL: "https://projeto-firebase-20092-default-rtdb.firebaseio.com",
  projectId: "projeto-firebase-20092",
  storageBucket: "projeto-firebase-20092.firebasestorage.app",
  messagingSenderId: "725885038280",
  appId: "1:725885038280:web:db076e521a0edc08c43ffd"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db };
// Firebase modular initialization (ES module)
// Import the functions you need from the SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAwQPn1QtvRwuW0xDHbl1vO5ubSYwUUG3c",
  authDomain: "hicham-markhet1.firebaseapp.com",
  databaseURL: "https://hicham-markhet1-default-rtdb.firebaseio.com",
  projectId: "hicham-markhet1",
  storageBucket: "hicham-markhet1.firebasestorage.app",
  messagingSenderId: "868549044830",
  appId: "1:868549044830:web:f4b9e36534c158611aa2cf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Export for use in other modules
export { firebaseConfig, app, database };
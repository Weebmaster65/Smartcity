  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyALhiYpUM2piqCoWZ5wwvD-9BxlHHU_bjw",
    authDomain: "smart-city-1872b.firebaseapp.com",
    projectId: "smart-city-1872b",
    storageBucket: "smart-city-1872b.firebasestorage.app",
    messagingSenderId: "837906256257",
    appId: "1:837906256257:web:e7693441fee67eac7e9880"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db=getFirestore(app);

  export {app,auth,db}
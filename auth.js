import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "glamour-831f8.firebaseapp.com",
  projectId: "glamour-831f8",
  storageBucket: "glamour-831f8.firebasestorage.app",
  messagingSenderId: "276384349032",
  appId: "1:276384349032:web:0b8885f570be09de5f34dd",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.login = async ()=>{
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try{
    await signInWithEmailAndPassword(auth,email,password);

    if(email === "glamour@gmail.com"){
      window.location="admin.html";
    }else{
      window.location="index.html";
    }

  }catch(error){
    alert(error.message);
  }
}

window.register = async ()=>{
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  await createUserWithEmailAndPassword(auth,email,password);
  alert("Account Created");
}


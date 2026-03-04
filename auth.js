// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDZZGFzfqGdS1xt276jpDrT18mhFhWgIf8",
  authDomain: "glamour-831f8.firebaseapp.com",
  projectId: "glamour-831f8",
  storageBucket: "glamour-831f8.firebasestorage.app",
  messagingSenderId: "276384349032",
  appId: "1:276384349032:web:0b8885f570be09de5f34dd",
  measurementId: "G-PF7C6S6DLC"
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


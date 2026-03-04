import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc 
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

import { 
  getAuth, 
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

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
const db = getFirestore(app);
const auth = getAuth(app);

const adminEmail = "glamour@gmail.com";

// 🔐 حماية الصفحة
onAuthStateChanged(auth, (user) => {

  if (!user) {
    // مش مسجل دخول
    window.location = "login.html";
    return;
  }

  if (user.email !== adminEmail) {
    alert("Access Denied - Admin Only");
    window.location = "index.html";
    return;
  }

  // لو وصل هنا يبقى أدمن
  document.getElementById("adminSection").style.display = "block";
  loadAdminProducts();
});


// ➕ إضافة منتج
window.addProduct = async () => {

  await addDoc(collection(db, "products"), {
    name: document.getElementById("name").value,
    description: document.getElementById("description").value,
    price: Number(document.getElementById("price").value),
    oldPrice: Number(document.getElementById("oldPrice").value),
    stock: Number(document.getElementById("stock").value),
    image: document.getElementById("image").value,
    isNew: document.getElementById("isNew").checked,
    createdAt: new Date()
  });

  alert("Product Added Successfully 👑");
  loadAdminProducts();
};


// 📦 تحميل المنتجات
async function loadAdminProducts() {

  const querySnapshot = await getDocs(collection(db, "products"));
  const container = document.getElementById("adminProducts");
  container.innerHTML = "";

  querySnapshot.forEach((docSnap) => {
    const p = docSnap.data();

    container.innerHTML += `
      <div style="margin-bottom:10px;">
        ${p.name} - ${p.price} EGP
        <button onclick="deleteProduct('${docSnap.id}')">Delete</button>
      </div>
    `;
  });
}


// ❌ حذف منتج
window.deleteProduct = async (id) => {
  await deleteDoc(doc(db, "products", id));
  loadAdminProducts();
};


// 🚪 تسجيل خروج
window.logoutAdmin = async () => {
  await signOut(auth);
  window.location = "login.html";
};
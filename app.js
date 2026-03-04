import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getFirestore, collection, getDocs, doc, updateDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "glamour-831f8.firebaseapp.com",
  projectId: "glamour-831f8",
  storageBucket: "glamour-831f8.firebasestorage.app",
  messagingSenderId: "276384349032",
  appId: "1:276384349032:web:0b8885f570be09de5f34dd",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const productsContainer = document.getElementById("products");

async function loadProducts(){
  const querySnapshot = await getDocs(collection(db, "products"));
  productsContainer.innerHTML = "";

  querySnapshot.forEach((docSnap)=>{
    const p = docSnap.data();
    const card = document.createElement("div");
    card.classList.add("product-card");

    let badge = "";
    if(p.isNew) badge = `<div class="badge">NEW</div>`;
    if(p.stock == 0) badge = `<div class="badge">SALE</div>`;

    card.innerHTML = `
      ${badge}
      <img src="${p.image}" width="100%">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div>
        <span class="price">${p.price} EGP</span>
        ${p.oldPrice ? `<span class="old-price">${p.oldPrice}</span>` : ""}
      </div>
      <button onclick="buyNow('${docSnap.id}',${p.price})">Buy Now</button>
    `;

    card.onclick = ()=> window.location="product.html?id="+docSnap.id;
    productsContainer.appendChild(card);
  });
}

window.buyNow = async (id,price)=>{
  const res = await fetch("paymob.php",{
    method:"POST",
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({amount:price})
  });
  const data = await res.json();
  window.location = data.iframe_url;
}

loadProducts();
window.toggleDark = ()=>{
  document.body.classList.toggle("dark");
}


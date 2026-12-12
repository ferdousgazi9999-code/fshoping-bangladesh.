import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
const app=initializeApp(firebaseConfig), db=getFirestore(app);
const $=s=>document.querySelector(s); let products=[], cart=[], activeCat="সব";
const money=n=>"৳"+Number(n||0).toLocaleString("bn-BD");
const fallback=[
 {id:"sample1",name:"Classic Cotton T-Shirt",price:650,category:"পুরুষ",description:"আরামদায়ক কটন টি-শার্ট",image:""},
 {id:"sample2",name:"Everyday Kurti",price:950,category:"নারী",description:"দৈনন্দিন ব্যবহারের কুর্তি",image:""},
 {id:"sample3",name:"Casual Shirt",price:1200,category:"পুরুষ",description:"স্মার্ট ক্যাজুয়াল শার্ট",image:""}
];
function toast(t){$("#toast").textContent=t;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2600)}
async function loadProducts(){try{const snap=await getDocs(query(collection(db,"products"),orderBy("createdAt","desc")));products=snap.docs.map(d=>({id:d.id,...d.data()}));}catch(e){products=[]}if(!products.length)products=fallback;renderProducts()}
function renderProducts(){const shown=products.filter(p=>activeCat==="সব"||p.category===activeCat);$("#productTotal").textContent=shown.length+"টি পণ্য";$("#products").innerHTML=shown.map(p=>`<article class="product-card"><div class="product-image">${p.image?`<img src="${esc(p.image)}" alt="">`:`<div class="placeholder-fashion"><span>F</span><small>FASHION</small></div>`}<span class="product-tag">${esc(p.category||"ফ্যাশন")}</span></div><div class="product-info"><h3>${esc(p.name)}</h3><p>${esc(p.description||"")}</p><div class="product-buy"><b>${money(p.price)}</b><button class="add-btn" data-add="${p.id}">কার্টে যোগ +</button></div></div></article>`).join("")||"<p>এখনো কোনো পণ্য যোগ করা হয়নি।</p>";}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderCart(){$("#cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);$("#cartItems").innerHTML=cart.map(x=>`<div class="cart-item"><div><b>${esc(x.name)}</b><small>${money(x.price)} × ${x.qty}</small></div><div class="qty"><button data-dec="${x.id}">−</button><b>${x.qty}</b><button data-inc="${x.id}">+</button><button data-remove="${x.id}">×</button></div></div>`).join("")||"<p class='empty'>আপনার কার্ট খালি।</p>";$("#cartTotal").textContent=money(cart.reduce((a,x)=>a+x.price*x.qty,0))}
$("#products").addEventListener("click",e=>{const id=e.target.dataset.add;if(!id)return;const p=products.find(x=>x.id===id);const old=cart.find(x=>x.id===id);old?old.qty++:cart.push({...p,qty:1});renderCart();toast("কার্টে যোগ হয়েছে")});
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeCat=b.dataset.cat;renderProducts()});
function openCart(){$("#overlay").classList.add("show");$("#cartDrawer").classList.add("open")}function closeCart(){$("#overlay").classList.remove("show");$("#cartDrawer").classList.remove("open")}
$("#cartToggle").onclick=openCart;$("#closeCart").onclick=closeCart;$("#overlay").onclick=closeCart;
$("#cartItems").onclick=e=>{let id=e.target.dataset.inc||e.target.dataset.dec||e.target.dataset.remove;if(!id)return;let p=cart.find(x=>x.id===id);if(e.target.dataset.inc)p.qty++;if(e.target.dataset.dec)p.qty--;if(e.target.dataset.remove||p.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart()};
$("#checkoutBtn").onclick=()=>{if(!cart.length)return toast("আগে পণ্য কার্টে যোগ করুন");$("#checkoutSummary").innerHTML=`<p>${cart.map(x=>`${esc(x.name)} × ${x.qty}`).join("<br>")}</p><b>সর্বমোট: ${money(cart.reduce((a,x)=>a+x.price*x.qty,0))}</b>`;closeCart();$("#checkoutModal").classList.add("show")};
$("#closeCheckout").onclick=()=>$("#checkoutModal").classList.remove("show");
$("#orderForm").onsubmit=async e=>{e.preventDefault();if(!cart.length)return;const f=new FormData(e.target),items=cart.map(x=>({productId:x.id,name:x.name,price:Number(x.price),qty:x.qty}));const order={customerName:f.get("name").trim(),phone:f.get("phone").trim(),address:f.get("address").trim(),note:f.get("note").trim(),items,total:cart.reduce((a,x)=>a+x.price*x.qty,0),status:"নতুন",payment:"Cash on Delivery",createdAt:serverTimestamp()};try{await addDoc(collection(db,"orders"),order);cart=[];renderCart();e.target.reset();$("#checkoutModal").classList.remove("show");toast("অর্ডার সফলভাবে জমা হয়েছে। ধন্যবাদ!")}catch(err){toast("অর্ডার জমা হয়নি। Firebase সেটআপ যাচাই করুন।");console.error(err)}};
loadProducts();renderCart();
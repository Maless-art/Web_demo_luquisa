let cart = [];

function addToCart(productId){
const qtyInput = document.getElementById("modalQty");
const qty = qtyInput ? parseInt(qtyInput.value) : 1;
  const product = PRODUCTS.find(p => p.id === productId);
  if(!product) return;

  const existingItem = cart.find(item => item.id === productId);

if(existingItem){
  existingItem.qty += qty;
  renderCart();
  updateCartCount();
  return;
}
 cart.push({
  ...product,
  qty
});

renderCart();
updateCartCount();
console.log("Carrito:", JSON.stringify(cart, null, 2));
}

function updateCartCount(){
  const cartCount = document.getElementById("cartCount");
  if(!cartCount) return;

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCount.textContent = totalItems;
}

function renderCart(){
  const cartItems = document.getElementById("cartItems");
  if(!cartItems) return;

  if(cart.length === 0){
    cartItems.innerHTML = `<p>Tu carrito está vacío.</p>`;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cartItem">
      <strong>${item.name}</strong><br>
      ${item.qty} caja${item.qty > 1 ? "s" : ""}
    </div>
  `).join("");
}

// ===== TABS / NAV =====
const navItems = document.querySelectorAll(".nav .nav__item[data-tab]");
const panels = document.querySelectorAll(".panel");
const underline = document.getElementById("navUnderline");

function setActiveTab(tab){
  navItems.forEach(b => b.classList.toggle("is-active", b.dataset.tab === tab));
  panels.forEach(p => p.classList.toggle("is-active", p.dataset.panel === tab));
  moveUnderline();
  window.scrollTo({ top: 0, behavior: "smooth" });
if(tab === "productos"){
  selectedCategory = "todos";
    renderProducts("all");
}
}
function moveUnderline(){
  const active = document.querySelector(".nav__item.is-active");
  if(!active) return;

  const nav = active.closest(".nav");
  const rNav = nav.getBoundingClientRect();
  const rBtn = active.getBoundingClientRect();

  // clave: sumar el scroll horizontal del nav
  const left = (rBtn.left - rNav.left) + nav.scrollLeft;

  underline.style.left = left + "px";
  underline.style.width = rBtn.width + "px";
}

navItems.forEach(btn=>{
  btn.addEventListener("click", ()=> setActiveTab(btn.dataset.tab));
});

window.addEventListener("resize", moveUnderline);
window.addEventListener("load", moveUnderline);
document.querySelector(".nav").addEventListener("scroll", moveUnderline);

// Permite que botones en contenido cambien de tab
document.querySelectorAll("[data-tab]").forEach(el=>{
  el.addEventListener("click", ()=>{
    const t = el.getAttribute("data-tab");
    if(t) setActiveTab(t);
  });
});


// ===== SLIDER (2 imágenes, cada 5s) =====
const heroSubtitle = document.getElementById("heroSubtitle");
const slideImg = document.getElementById("slideImg");
const sliderImages = ["img/slider-1.png", "img/slider-2.png"];
let slideIndex = 0;
let slideTimer = null;

function showSlide(i){
  const nextIndex = (i + sliderImages.length) % sliderImages.length;
  const slider = document.querySelector(".hero__slider");

  slider.classList.remove("in");
  slider.classList.add("out");

  setTimeout(()=>{
    slideIndex = nextIndex;
    slideImg.style.transition = "none";
    slideImg.src = sliderImages[slideIndex];
    slideImg.style.transform = "translateX(100%)";
    updateHeroText(slideIndex);

    requestAnimationFrame(()=>{
      requestAnimationFrame(()=>{
        slideImg.style.transition = "transform 1.45s ease";
        slider.classList.remove("out");
        slider.classList.add("in");
        slideImg.style.transform = "translateX(0)";
      });
    });
  }, 420);
}
function startSlider(){
  if(slideTimer) clearInterval(slideTimer);
  slideTimer = setInterval(()=> showSlide(slideIndex + 1), 8000);
}
document.getElementById("prevSlide").addEventListener("click", ()=>{
  showSlide(slideIndex - 1);
  startSlider();
});
document.getElementById("nextSlide").addEventListener("click", ()=>{
  showSlide(slideIndex + 1);
  startSlider();
});
startSlider();
showSlide(0);

const heroTitle = document.getElementById("heroTitle");

function updateHeroText(index){

  if(index === 0){
    heroTitle.innerHTML = `
      CALIDAD Y <br>
      <span class="red">RENDIMIENTO</span><br>
      <span class="gold">PARA TU MOTOR</span>
    `;

    heroSubtitle.textContent =
      "Soluciones profesionales para el cuidado automotriz e industrial.";
  }

  if(index === 1){
    heroTitle.innerHTML = `
      GRAN VARIEDAD <br>
      <span class="green">EN PRODUCTOS DE</span><br>
      <span class="blueLight">LIMPIEZA</span>
    `;

    heroSubtitle.textContent =
      "Contamos con productos para la mayoría de sus necesidades, industriales y domésticas.";
  }
}
// ===== DATA DEMO: productos y fichas =====
const PRODUCTS = [
  {
    id:"p4",
    name:"R-01 Eliminador de Olores",
    brand:"roadmaster",
    category:"limpieza",
    img:"img/products/R-01.png",
    desc:"Aquí debe estar una breve reseña del producto y su uso.",
    presentations:["32oz"],
    videoUrl:"#"
  },
  {
    id:"p3",
    name:"Special Coolant",
    brand:"roadmaster",
    category:"aditivos",
    img:"img/products/SPECIAL_COOLANT.png",
    desc:"Aquí debe estar una breve reseña del producto y su uso.",
    presentations:["32oz", "Galón"],
    videoUrl:"#"
  },
  {
    id:"p1",
    name:"Krownx Aceite 20W-50",
    brand:"krownx",
    category:"lubricantes",
    img:"img/products/20w50.png",
    desc:"Aquí debe estar una breve reseña del producto y su uso.",
    presentations:["1Qt", "Galón"],
    videoUrl:"#"
  },
  {
    id:"p2",
    name: "Sellador de Junta de Cabeza",
    brand: "Rislone",
    category: "aditivos",
    img: "img/products/aditivos.png",
    desc: "Aditivo sellador de bloque.",
    presentations: ["567 g"],
    videoUrl: "#"
  },
  {
    id:"p6",
    name: "R-05 Desengrasante Multipropósitos",
    brand: "Road Master",
    category: "industria alimentaria",
    img: "img/products/industria_alimentaria.png",
    desc: "Desengrasante para uso doméstico, ideal para la limpieza de estufas, sobres de granito y más.",
    presentations: ["32oz"],
    videoUrl: "#"
  },
  
{
    id:"p8",
    name: "Sulfato de Amonio",
    brand: "Materia Prima",
    category: "industria quimica",
    img: "img/products/industria_quimica.png",
    desc: "Sulfato de Amonio, utilizado en la fabricación de......",
    presentations: ["120 GLS"],
    videoUrl: "#"
  },
{
    id:"p5",
    name: "Pastilla de Cloro para Piscinas",
    brand: "Road Master",
    category: "quimicos",
    img: "img/products/quimicos.png",
    desc: "Pastilla de cloro multifuncional para piscinas en general",
    presentations: ["5 unidades - (1000g)"],
    videoUrl: "#"
  },
  {
    id:"p3.1",
    name: "Aguarrás",
    brand: "Road Master",
    category: "solventes",
    img: "img/products/solventes.png",
    desc: "Solvente de pinturas y barnices",
    presentations: ["16oz", "32oz", "1/2GL", "GL"],
    videoUrl: "#"
  },
  {
    id:"p9",
    name: "Cal Hidratada",
    brand: "Horcalsa",
    category: "industria de la construccion",
    img: "img/products/industria_construccion.png",
    desc: "Hidróxido de calcio utilizado en la construcción para...",
    presentations: ["25kg"],
    videoUrl: "#"
  },




];

const SHEETS = [
  { name:"Krownx Aceite 20W-50 — Ficha Técnica", category:"lubricantes", file:"#"},
  { name:"Special Coolant — Ficha Técnica", category:"quimicos", file:"#"},
  { name:"R-01 Eliminador de Olores — Ficha Técnica", category:"quimicos", file:"#"},
];


// ===== RENDER PRODUCTOS (tab Productos) =====
const productsGrid = document.getElementById("productsGrid");
const searchProducts = document.getElementById("searchProducts");
const filterCategory = document.getElementById("filterCategory");
const filterBrand = document.getElementById("filterBrand");

function renderProducts(category = "all"){
  const q = (searchProducts.value || "").toLowerCase().trim();
  const cat = filterCategory.value;
  const br = filterBrand.value;


 const filtered = PRODUCTS.filter(p=>{
  const okQ = !q || p.name.toLowerCase().includes(q);
  const okC = category === "all" || p.category.toLowerCase().trim() === category.toLowerCase().trim();
  const okB = br === "all" || p.brand === br;
  return okQ && okC && okB;
})
.sort((a,b)=>{
  const na = parseInt(a.id.replace("p",""));
  const nb = parseInt(b.id.replace("p",""));
  return na - nb;
});

  productsGrid.innerHTML = filtered.map(p=>`
    <article class="card product" data-product-id="${p.id}">
      <div class="card__img"><img src="${p.img}" alt="${p.name}" /></div>
      <div class="card__body">
<div class="productCard__top">
  <button class="productCard__cat" onclick="event.stopPropagation(); openProductsCategory('${p.category}')">
    ${p.category}
  </button>

  <div class="productCard__pres">
    ${(p.presentations || []).map(x => `<span class="pill">${x}</span>`).join("")}
  </div>
</div>

<h4>${p.name}</h4>
<p>${p.desc || ""}</p>

</div>
    </article>
  `).join("") || `<div class="notice">No hay resultados (demo).</div>`;

  // click -> modal
  document.querySelectorAll('[data-product-id]').forEach(el=>{
    el.addEventListener("click", ()=>{
      const id = el.getAttribute("data-product-id");
      openProductModal(id);
    });
  });
}

searchProducts.addEventListener("input", renderProducts);
filterCategory.addEventListener("change", renderProducts);
filterBrand.addEventListener("change", renderProducts);
renderProducts();

document.querySelectorAll(".dropdownMenu a[data-category]").forEach(link=>{
  link.addEventListener("click", (e)=>{
    e.preventDefault();

    const category = link.dataset.category;
    selectedCategory = category;

    setActiveTab("productos");

    if(category === "materia-prima"){
      renderProductsByParentCategory("materia-prima");
    } else {
      renderProducts(category);
    }
  });
});



function openProductsCategory(category){
  setActiveTab("productos");
  filterCategory.value = category;
  renderProducts(category);
}

window.openProductsCategory = function(category){
  setActiveTab("productos");
  renderProducts(category);
};

// ===== RENDER FICHAS =====
const sheetsList = document.getElementById("sheetsList");
const searchSheets = document.getElementById("searchSheets");
const filterSheetsCat = document.getElementById("filterSheetsCat");

function renderSheets(){
  const q = (searchSheets.value || "").toLowerCase().trim();
  const cat = filterSheetsCat.value;

  const filtered = SHEETS.filter(s=>{
    const okQ = !q || s.name.toLowerCase().includes(q);
    const okC = cat === "all" || s.category === cat;
    return okQ && okC;
  });

  sheetsList.innerHTML = filtered.map(s=>`
    <div class="listItem">
      <div>
        <b>${s.name}</b><div class="tiny muted">Categoría: ${s.category}</div>
      </div>
      <button class="btn primary" onclick="alert('Descarga demo')">DESCARGAR</button>
    </div>
  `).join("") || `<div class="notice">No hay resultados (demo).</div>`;
}
searchSheets.addEventListener("input", renderSheets);
filterSheetsCat.addEventListener("change", renderSheets);
renderSheets();


// ===== MODAL PRODUCTO =====
const modal = document.getElementById("productModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalPres = document.getElementById("modalPres");
const btnVideo = document.getElementById("btnVideo");
const btnCotizar = document.getElementById("btnCotizar");
let selectedCategory = "todos";

function openProductModal(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return;

  modalImg.src = p.img;
  modalTitle.textContent = "" + p.name;
   modalPres.innerHTML = (p.presentations || []).map(x=>`<span class="pill">${x}</span>`).join("");
   modalPres.innerHTML += `
  <div class="modalQty">
    <label>Cajas:</label>
    <input id="modalQty" type="number" min="1" value="1">
  </div>
`;

  btnVideo.onclick = ()=> alert("Aquí iría el video del producto (demo).");
  btnCotizar.onclick = ()=> addToCart(id);("Aquí iría cotizar / formulario / WhatsApp (demo).");

  modal.setAttribute("aria-hidden", "false");
}

function closeModal(){
  modal.setAttribute("aria-hidden", "true");
}
modal.addEventListener("click", (e)=>{
  if(e.target.hasAttribute("data-close")) closeModal();
});
document.addEventListener("keydown", (e)=>{
  if(e.key === "Escape" && modal.getAttribute("aria-hidden")==="false") closeModal();
});
document.querySelectorAll("[data-close]").forEach(el=> el.addEventListener("click", closeModal));


// ===== SCROLL TOP =====
document.getElementById("toTop").addEventListener("click", ()=>{
  window.scrollTo({ top: 0, behavior: "smooth" });
});



const globalSearch = document.getElementById("globalSearch");
const globalSearchBtn = document.getElementById("globalSearchBtn");

// opcional: si ya tienes un input de búsqueda en Productos / Fichas, pon aquí sus ids
const productsSearch = document.getElementById("productsSearch"); // si existe
const fichasSearch = document.getElementById("fichasSearch");     // si existe

function runGlobalSearch(){
  const q = (globalSearch?.value || "").trim().toLowerCase();
  if(!q) return;

  // Ir a pestaña productos
  const btnProductos = document.querySelector('.nav__item[data-tab="productos"]');
  if(btnProductos) btnProductos.click();

  // Esperar que se rendericen los productos
  setTimeout(()=>{
    const cards = document.querySelectorAll(".product-card"); // usa la clase real de tus cards

    cards.forEach(card=>{
      const text = card.innerText.toLowerCase();
      if(text.includes(q)){
        card.style.display = "block";
      }else{
        card.style.display = "none";
      }
    });

  }, 100);
}
// ===== FILTRO EN PANEL PRODUCTOS =====

function filterProducts(term){
  const q = (term || "").trim().toLowerCase();
  const cards = document.querySelectorAll("article.card.product");

  cards.forEach(card=>{
    const text = card.innerText.toLowerCase();
    card.style.display = (!q || text.includes(q)) ? "" : "none";
  });
}

searchProducts?.addEventListener("input", (e)=>{
  filterProducts(e.target.value);
});

// ==== FUNCION PARA CATEGORIA DE PRODUCTOS ====






// ===== BUSCADOR GENERAL (arriba en header) =====
function runGlobalSearch(){
  const q = (globalSearch?.value || "").trim();
  if(!q) return;

  // Cambiar a pestaña productos
  const btnProductos = document.querySelector('.nav__item[data-tab="productos"]');
  btnProductos?.click();

  // Esperar pequeño render y filtrar
  setTimeout(()=>{
    if(searchProducts){
      searchProducts.value = q;
      filterProducts(q);
      searchProducts.focus();
    }
  }, 80);
}
let chatMock;
let chatBody;
let chatInput;
let chatSend;
let chatClose;
let chatStatus;
let waMockBtn;

document.addEventListener("DOMContentLoaded", () => {
  chatMock   = document.getElementById("chatMock");
  chatBody   = document.getElementById("chatBody");
  chatInput  = document.getElementById("chatInput");
  chatSend   = document.getElementById("chatSend");
  chatClose  = document.getElementById("chatClose");
  chatStatus = document.getElementById("chatStatus");
  waMockBtn  = document.getElementById("waMockBtn");

  waMockBtn?.addEventListener("click", (e)=>{
    e.preventDefault();
    openChat();
  });

  chatClose?.addEventListener("click", closeChat);
  chatSend?.addEventListener("click", sendManual);
  chatInput?.addEventListener("keydown", (e)=>{
    if(e.key === "Enter") sendManual();
  });
});

// ===== QUEJAS PROTEGIDO =====
const PASS_QUEJAS = "123"; // <-- cambia aquí

const btnQuejas   = document.getElementById("btnQuejas");
const qPassModal  = document.getElementById("qPassModal");
const qPassInput  = document.getElementById("qPassInput");
const qPassErr    = document.getElementById("qPassErr");
const qPassClose  = document.getElementById("qPassClose");
const qPassOk     = document.getElementById("qPassOk");

const panelQuejas = document.getElementById("panelQuejas");
const btnVolver   = document.getElementById("qVolver");

// si tu panel contacto es otro, ajusta este selector:
const panelContacto = document.querySelector('.panel[data-panel="contacto"]');

function openPass(){
  qPassErr.style.display = "none";
  qPassInput.value = "";
  qPassModal.classList.add("is-open");
  qPassModal.setAttribute("aria-hidden","false");
  setTimeout(()=> qPassInput.focus(), 50);
}
function closePass(){
  qPassModal.classList.remove("is-open");
  qPassModal.setAttribute("aria-hidden","true");
}

function showQuejas(){
  // oculta contacto y muestra quejas
  if(panelContacto) panelContacto.style.display = "none";
  panelQuejas.style.display = "block";
  closePass();
  window.scrollTo({top:0, behavior:"smooth"});
}

function backToContacto(){
  panelQuejas.style.display = "none";
  if(panelContacto) panelContacto.style.display = "block";
  window.scrollTo({top:0, behavior:"smooth"});
}

btnQuejas?.addEventListener("click", openPass);
qPassClose?.addEventListener("click", closePass);
qPassModal?.addEventListener("click", (e)=> { if(e.target === qPassModal) closePass(); });

qPassOk?.addEventListener("click", () => {
  const val = (qPassInput.value || "").trim();
  if(val === PASS_QUEJAS){
    showQuejas();
  }else{
    qPassErr.style.display = "block";
    qPassInput.select();
  }
});

qPassInput?.addEventListener("keydown", (e)=>{
  if(e.key === "Enter") qPassOk.click();
  if(e.key === "Escape") closePass();
});

btnVolver?.addEventListener("click", backToContacto);
// ====== abrir/cerrar ======
function openChat(){
  if(!chatMock) { console.warn("No existe #chatMock"); return; }

  chatMock.style.display = "block";
  chatMock.setAttribute("aria-hidden","false");

  if(chatBody && !chatBody.dataset.seeded){
    runDemoScript();
    chatBody.dataset.seeded = "1";
  }

  setTimeout(()=> chatInput?.focus(), 120);
}

function closeChat(){
  if(!chatMock) return;
  chatMock.setAttribute("aria-hidden","true");
  chatMock.style.display = "none";
}

// listeners
waMockBtn?.addEventListener("click", (e)=>{
  e.preventDefault();
  openChat();
});
chatClose?.addEventListener("click", closeChat);

// ===== helpers UI =====
function addMsg(who, text, meta){
  if(!chatBody) return;

  const row = document.createElement("div");
  row.className = `msg ${who}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  if(meta){
    const m = document.createElement("div");
    m.className = "metaLine";
    m.textContent = meta;
    bubble.appendChild(m);
  }

  row.appendChild(bubble);
  chatBody.appendChild(row);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function addTyping(){
  if(!chatBody) return;

  const row = document.createElement("div");
  row.className = "msg bot";
  row.id = "typingRow";

  const bubble = document.createElement("div");
  bubble.className = "bubble";

  const t = document.createElement("span");
  t.className = "typing";
  t.innerHTML = `<span class="dot"></span><span class="dot"></span><span class="dot"></span>`;
  bubble.appendChild(t);

  row.appendChild(bubble);
  chatBody.appendChild(row);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function removeTyping(){
  document.getElementById("typingRow")?.remove();
}

function pickSellerByZone(zone){
  const z = (zone||"").toLowerCase();
  if(z.includes("aguadulce")) return { name:"Eduardo (Aguadulce)", phone:"507-6XXX-XXXX" };
  if(z.includes("chitr") || z.includes("herrera")) return { name:"María (Herrera)", phone:"507-6XXX-XXXX" };
  if(z.includes("santiago") || z.includes("veraguas")) return { name:"Luis (Veraguas)", phone:"507-6XXX-XXXX" };
  return { name:"Equipo Ventas", phone:"507-6XXX-XXXX" };
}

function wait(ms){ return new Promise(res=>setTimeout(res, ms)); }

async function runDemoScript(){
  if(!chatBody) return;

  chatBody.innerHTML = "";
await wait(1000); 
  addMsg("user","Hola");
  addTyping(); 
  await wait(2000); 
  removeTyping();

  addMsg("bot","Hola, ¿cómo podemos ayudarte?");
  await wait(2000);

  addMsg("user","¿Dónde puedo comprar el Eliminador de olores?");
  addTyping(); 
  await wait(2000); 
  removeTyping();

  addMsg("bot","¿De dónde nos escribes?");
  await wait(2000);

  addMsg("user","De Aguadulce");
  addTyping(); 
  await wait(2000); 
  removeTyping();

  addMsg("bot","Gracias por su paciencia, estamos asignando a un ejecutivo de ventas para que le atienda con prontitud.");
  if(chatStatus) chatStatus.textContent = "Asignando ejecutivo…";
  await wait(2000);

  const seller = pickSellerByZone("Aguadulce");
  if(chatStatus) chatStatus.textContent = `Asignado: ${seller.name}`;
  addMsg("bot",`Listo ✅ Te atenderá: ${seller.name}.`, `Notificación enviada a ${seller.phone} (demo)`);
await wait (2000);
}
// Enviar manual (demo)
function sendManual(){
  const v = (chatInput?.value || "").trim();
  if(!v) return;

  addMsg("user", v);
  chatInput.value = "";

  addTyping();
  setTimeout(()=>{
    removeTyping();
    addMsg("bot","Demo: tu mensaje fue recibido. En la versión real, aquí responde un agente o bot.");
  }, 650);
}

chatSend?.addEventListener("click", sendManual);
chatInput?.addEventListener("keydown", (e)=>{
  if(e.key === "Enter") sendManual();
});
console.log("APP ARRANCÓ ✅");

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM READY ✅");

  const btn  = document.getElementById("waMockBtn");
  const mock = document.getElementById("chatMock");

  console.log("waBtn =", btn);
  console.log("chatMock =", mock);

  btn?.addEventListener("click", (e) => {
    e.preventDefault();
    console.log("CLICK waBtn ✅");
    openChat();
  });
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");

cartBtn.onclick = () => {
  cartModal.style.display = "flex";
};
 const cartCloseBtn = document.getElementById("cartCloseBtn");

cartCloseBtn?.addEventListener("click", () => {
  cartModal.style.display = "none";
});
});


// Debug dentro de openChat
const _openChat = openChat;
openChat = function () {
  console.log("openChat() llamado ✅", { chatMock: window.chatMock, dom: document.getElementById("chatMock") });
  return _openChat();
};
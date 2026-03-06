// ===== TABS / NAV =====
const navItems = document.querySelectorAll(".nav__item");
const panels = document.querySelectorAll(".panel");
const underline = document.getElementById("navUnderline");

function setActiveTab(tab){
  navItems.forEach(b => b.classList.toggle("is-active", b.dataset.tab === tab));
  panels.forEach(p => p.classList.toggle("is-active", p.dataset.panel === tab));
  moveUnderline();
  window.scrollTo({ top: 0, behavior: "smooth" });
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
  slideIndex = (i + sliderImages.length) % sliderImages.length;
  slideImg.style.opacity = "0";

  setTimeout(()=>{
    slideImg.src = sliderImages[slideIndex];
    slideImg.style.opacity = "1";

    updateHeroText(slideIndex);  // 👈 aquí cambia el texto
  }, 180);
}

function startSlider(){
  if(slideTimer) clearInterval(slideTimer);
  slideTimer = setInterval(()=> showSlide(slideIndex + 1), 5000);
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
    id:"p2",
    name:"R-01 Eliminador de Olores",
    brand:"roadmaster",
    category:"quimicos",
    img:"img/products/R-01.png",
    desc:"Aquí debe estar una breve reseña del producto y su uso.",
    presentations:["32oz"],
    videoUrl:"#"
  },
  {
    id:"p3",
    name:"Special Coolant",
    brand:"roadmaster",
    category:"quimicos",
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
  }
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

function renderProducts(){
  const q = (searchProducts.value || "").toLowerCase().trim();
  const cat = filterCategory.value;
  const br = filterBrand.value;

  const filtered = PRODUCTS.filter(p=>{
    const okQ = !q || p.name.toLowerCase().includes(q);
    const okC = cat === "all" || p.category === cat;
    const okB = br === "all" || p.brand === br;
    return okQ && okC && okB;
  });

  productsGrid.innerHTML = filtered.map(p=>`
    <article class="card product" data-product-id="${p.id}">
      <div class="card__img"><img src="${p.img}" alt="${p.name}" /></div>
      <div class="card__body">
        <h4>${p.name}</h4>
        <p class="tiny muted">${p.desc}</p>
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

function openProductModal(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return;

  modalImg.src = p.img;
  modalTitle.textContent = "Aquí debe estar el nombre del producto: " + p.name;
   modalPres.innerHTML = (p.presentations || []).map(x=>`<span class="pill">${x}</span>`).join("");

  btnVideo.onclick = ()=> alert("Aquí iría el video del producto (demo).");
  btnCotizar.onclick = ()=> alert("Aquí iría cotizar / formulario / WhatsApp (demo).");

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

 
});

// Debug dentro de openChat
const _openChat = openChat;
openChat = function () {
  console.log("openChat() llamado ✅", { chatMock: window.chatMock, dom: document.getElementById("chatMock") });
  return _openChat();
};
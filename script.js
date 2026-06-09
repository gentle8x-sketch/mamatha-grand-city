const WHATSAPP_NUMBER = "918086035507"; // change to real restaurant WhatsApp number

const menuBtn = document.getElementById("menuBtn"), navMenu = document.getElementById("navMenu");
if (menuBtn) menuBtn.onclick = () => navMenu.classList.toggle("open");

const revealEls = document.querySelectorAll(".reveal");
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      e.target.querySelectorAll("[data-count]").forEach(animateNumber);
    }
  })
}, { threshold: .2 });
revealEls.forEach(el => obs.observe(el));

function animateNumber(el) {
  if (el.dataset.done) return; el.dataset.done = "1";
  const target = parseFloat(el.dataset.count), decimal = el.dataset.decimal === "true";
  const startTime = performance.now(), duration = 1400;
  function frame(now) {
    const p = Math.min((now - startTime) / duration, 1);
    const val = target * p;
    el.textContent = decimal ? val.toFixed(1) : Math.floor(val).toLocaleString("en-IN");
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const menuItems = [
  { cat: "Biriyani", name: "Chicken Biriyani", img: "https://healux.in/wp-content/uploads/2020/11/ChickenBiryani.jpg", desc: "Aromatic rice with tender chicken and rich masala.", sizes: { Quarter: 90, Half: 140, Full: 220 } },
  { cat: "Biriyani", name: "Mutton Biriyani", img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80", desc: "Premium mutton biriyani with deep flavour.", sizes: { Quarter: 130, Half: 220, Full: 340 } },
  { cat: "Biriyani", name: "Beef Biriyani", img: "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=900&q=80", desc: "Soft beef pieces with spicy biriyani rice.", sizes: { Quarter: 110, Half: 180, Full: 280 } },
  { cat: "Mandi", name: "Chicken Mandi", img: "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?auto=format&fit=crop&w=900&q=80", desc: "Arabic rice with juicy chicken and mandi flavour.", sizes: { Quarter: 170, Half: 320, Full: 600 } },
  { cat: "Mandi", name: "Mutton Mandi", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80", desc: "Grand mandi rice served with tender mutton.", sizes: { Quarter: 260, Half: 500, Full: 950 } },
  { cat: "Mandi", name: "Beef Mandi", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80", desc: "Smoky beef mandi with premium rice.", sizes: { Quarter: 220, Half: 420, Full: 800 } },
  { cat: "Grill", name: "Al Faham", img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80", desc: "Spicy grilled chicken with signature marinade.", sizes: { Quarter: 150, Half: 280, Full: 520 } },
  { cat: "Grill", name: "Shawaya", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=900&q=80", desc: "Roasted chicken with soft smoky taste.", sizes: { Quarter: 140, Half: 260, Full: 500 } },
  { cat: "Drinks", name: "Pepsi", img: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=900&q=80", desc: "Cold refreshing soft drink.", sizes: { "250ml": 25, "500ml": 45, "1 Litre": 80 } },
  { cat: "Drinks", name: "Coca Cola", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=900&q=80", desc: "Classic chilled cola.", sizes: { "250ml": 25, "500ml": 45, "1 Litre": 80 } },
  { cat: "Drinks", name: "Sprite", img: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=900&q=80", desc: "Lemon refreshing soft drink.", sizes: { "250ml": 25, "500ml": 45, "1 Litre": 80 } }
];

let cart = [];
const grid = document.getElementById("menuGrid"), cartItems = document.getElementById("cartItems"), cartTotal = document.getElementById("cartTotal");
const mobileCartBtn = document.getElementById("mobileCartBtn");
const mobileCartCount = document.getElementById("mobileCartCount");
const cartBox = document.getElementById("cartBox") || document.querySelector(".cart");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartBtn = document.getElementById("closeCartBtn");

function openCart() {
  if (cartBox) cartBox.classList.add("mobile-open");
  if (cartOverlay) cartOverlay.classList.add("mobile-open");
}

function closeCart() {
  if (cartBox) cartBox.classList.remove("mobile-open");
  if (cartOverlay) cartOverlay.classList.remove("mobile-open");
}

if (mobileCartBtn) mobileCartBtn.onclick = openCart;
if (closeCartBtn) closeCartBtn.onclick = closeCart;
if (cartOverlay) cartOverlay.onclick = closeCart;

function renderMenu(cat = "all") {
  if (!grid) return;
  grid.innerHTML = "";
  menuItems.filter(i => cat === "all" || i.cat === cat).forEach(item => {
    const idx = menuItems.indexOf(item), first = Object.keys(item.sizes)[0];
    grid.insertAdjacentHTML("beforeend", `
   <article class="menu-card">
    <img src="${item.img}" alt="${item.name}">
    <div class="menu-body">
     <small class="eyebrow">${item.cat}</small>
     <h3>${item.name}</h3>
     <p>${item.desc}</p>
     <div class="menu-bottom">
      <div class="select-row">
       <select id="size-${idx}" onchange="updatePrice(${idx})">
        ${Object.entries(item.sizes).map(([s, p]) => `<option value="${s}">${s} - ₹${p}</option>`).join("")}
       </select>
       <input id="qty-${idx}" type="number" min="1" value="1">
      </div>
      <div id="price-${idx}" class="price-line">₹${item.sizes[first]}</div>
      <button class="btn primary full" onclick="addToCart(${idx})">Add to Cart</button>
     </div>
    </div>
   </article>`);
  });
}

window.updatePrice = (idx) => {
  const size = document.getElementById(`size-${idx}`).value;
  document.getElementById(`price-${idx}`).textContent = `₹${menuItems[idx].sizes[size]}`;
}

window.addToCart = (idx) => {
  const item = menuItems[idx], size = document.getElementById(`size-${idx}`).value, qty = parseInt(document.getElementById(`qty-${idx}`).value || "1");
  cart.push({ name: item.name, size, qty, price: item.sizes[size] });
  renderCart();
}

window.removeItem = (idx) => { cart.splice(idx, 1); renderCart(); }

function renderCart() {
  if (!cartItems) return;

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  if (mobileCartCount) mobileCartCount.textContent = count;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty">Cart is empty.</p>';
    cartTotal.textContent = "₹0";
    return;
  }
  cartItems.innerHTML = cart.map((i, idx) => `<div class="cart-item"><div><b>${i.name}</b><br><small>${i.size} × ${i.qty} = ₹${i.price * i.qty}</small></div><button class="remove" onclick="removeItem(${idx})">×</button></div>`).join("");
  cartTotal.textContent = "₹" + cart.reduce((s, i) => s + i.price * i.qty, 0);
}

document.querySelectorAll(".tab").forEach(btn => btn.onclick = () => {
  document.querySelectorAll(".tab").forEach(b => b.classList.remove("active")); btn.classList.add("active"); renderMenu(btn.dataset.cat);
});

const whatsappBtn = document.getElementById("whatsappBtn");
if (whatsappBtn) whatsappBtn.onclick = () => {
  if (!cart.length) { alert("Please add items to cart first."); return; }
  const note = document.getElementById("customerNote").value.trim(), total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  let msg = "Hello MAMATHA GRAND CITY, I want to place an order:%0A%0A";
  cart.forEach((i, n) => msg += `${n + 1}. ${i.name} - ${i.size} x ${i.qty} = ₹${i.price * i.qty}%0A`);
  msg += `%0ATotal: ₹${total}`; if (note) msg += `%0ANote: ${encodeURIComponent(note)}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
}

renderMenu();
renderCart();

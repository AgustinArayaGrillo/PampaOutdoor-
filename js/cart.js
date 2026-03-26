// ============================================================
// PAMPA OUTDOOR — Carrito de Compras
// ============================================================

let cart = JSON.parse(localStorage.getItem("pampaCart")) || [];

// --- Guardar en localStorage ---
function saveCart() {
  localStorage.setItem("pampaCart", JSON.stringify(cart));
}

// --- Agregar producto ---
function addToCart(productId, selectedSize) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const size = selectedSize || product.sizes[0];
  const existing = cart.find(i => i.id === productId && i.size === size);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, size, qty: 1 });
  }

  saveCart();
  updateCartUI();
  openCart();
  showToast(`${product.name} agregado al carrito`);
}

// --- Quitar producto ---
function removeFromCart(productId, size) {
  cart = cart.filter(i => !(i.id === productId && i.size === size));
  saveCart();
  updateCartUI();
}

// --- Cambiar cantidad ---
function changeQty(productId, size, delta) {
  const item = cart.find(i => i.id === productId && i.size === size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId, size);
  else { saveCart(); updateCartUI(); }
}

// --- Vaciar carrito ---
function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

// --- Total ---
function getCartTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

// --- Cantidad de items ---
function getCartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

// --- Actualizar UI ---
function updateCartUI() {
  const count = getCartCount();
  const countEl = document.getElementById("cartCount");
  if (countEl) {
    countEl.textContent = count;
    countEl.classList.toggle("visible", count > 0);
  }

  const itemsEl = document.getElementById("cartItems");
  const emptyEl = document.getElementById("cartEmpty");
  const footerEl = document.getElementById("cartFooter");
  const totalEl = document.getElementById("cartTotal");

  if (!itemsEl) return;

  if (cart.length === 0) {
    emptyEl && (emptyEl.style.display = "flex");
    footerEl && (footerEl.style.display = "none");
    // Limpiar items previos (excepto el empty)
    [...itemsEl.querySelectorAll(".cart-item")].forEach(el => el.remove());
    return;
  }

  emptyEl && (emptyEl.style.display = "none");
  footerEl && (footerEl.style.display = "block");

  // Limpiar y re-renderizar
  [...itemsEl.querySelectorAll(".cart-item")].forEach(el => el.remove());

  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img class="cart-item-img" src="${item.image}" alt="${item.name}"
           onerror="this.style.background='#f0ece7';this.src=''"  />
      <div class="cart-item-info">
        <div class="cart-item-brand">${item.brand}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">Talle: ${item.size}</div>
        <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id},'${item.size}',-1)">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},'${item.size}',1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id},'${item.size}')" aria-label="Eliminar">
        <i class="fas fa-trash-alt"></i>
      </button>
    `;
    itemsEl.appendChild(div);
  });

  if (totalEl) totalEl.textContent = formatPrice(getCartTotal());
}

// --- Abrir/cerrar carrito ---
function openCart() {
  document.getElementById("cartSidebar")?.classList.add("open");
  document.getElementById("cartOverlay")?.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cartSidebar")?.classList.remove("open");
  document.getElementById("cartOverlay")?.classList.remove("open");
  document.body.style.overflow = "";
}

// --- Toast notificación ---
function showToast(msg) {
  let toast = document.getElementById("cartToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "cartToast";
    toast.style.cssText = `
      position:fixed; bottom:90px; right:28px; z-index:9999;
      background:#3d3d3d; color:#fff; padding:12px 20px;
      border-radius:8px; font-size:.88rem; font-weight:500;
      box-shadow:0 4px 20px rgba(0,0,0,.2);
      transform:translateY(20px); opacity:0;
      transition:all .3s ease; pointer-events:none;
      max-width:280px; line-height:1.4;
    `;
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fas fa-check-circle" style="color:#c9a46a;margin-right:8px"></i>${msg}`;
  toast.style.opacity = "1";
  toast.style.transform = "translateY(0)";
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
  }, 2800);
}

// --- Inicializar eventos del carrito ---
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("cartToggle")?.addEventListener("click", openCart);
  document.getElementById("cartClose")?.addEventListener("click", closeCart);
  document.getElementById("cartOverlay")?.addEventListener("click", closeCart);
  document.getElementById("clearCart")?.addEventListener("click", clearCart);
  updateCartUI();
});

// ============================================================
// PAMPA OUTDOOR — Main JS
// ============================================================

document.addEventListener("DOMContentLoaded", () => {

  // ── Header sticky shadow ──────────────────────────────────
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    header?.classList.toggle("scrolled", window.scrollY > 10);
  });

  // ── Hamburger / nav mobile ────────────────────────────────
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");
  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    nav?.classList.toggle("open");
  });

  // Dropdowns en mobile (tap)
  document.querySelectorAll(".nav-item.has-dropdown > .nav-link").forEach(link => {
    link.addEventListener("click", e => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        link.closest(".nav-item").classList.toggle("open");
      }
    });
  });

  // ── Barra de búsqueda ────────────────────────────────────
  const searchBar   = document.getElementById("searchBar");
  const searchToggle = document.getElementById("searchToggle");
  const searchClose  = document.getElementById("searchClose");
  const searchInput  = document.getElementById("searchInput");

  searchToggle?.addEventListener("click", () => {
    searchBar?.classList.toggle("open");
    if (searchBar?.classList.contains("open")) searchInput?.focus();
  });
  searchClose?.addEventListener("click", () => searchBar?.classList.remove("open"));

  // ── Hero Slider ───────────────────────────────────────────
  const slides  = document.querySelectorAll(".hero-slide");
  const dots    = document.querySelectorAll(".dot");
  let current   = 0;
  let autoTimer;

  function goToSlide(n) {
    slides[current]?.classList.remove("active");
    dots[current]?.classList.remove("active");
    current = (n + slides.length) % slides.length;
    slides[current]?.classList.add("active");
    dots[current]?.classList.add("active");
  }

  function startAuto() {
    autoTimer = setInterval(() => goToSlide(current + 1), 5000);
  }
  function resetAuto() { clearInterval(autoTimer); startAuto(); }

  document.getElementById("heroNext")?.addEventListener("click", () => { goToSlide(current + 1); resetAuto(); });
  document.getElementById("heroPrev")?.addEventListener("click", () => { goToSlide(current - 1); resetAuto(); });
  dots.forEach(dot => dot.addEventListener("click", () => { goToSlide(+dot.dataset.slide); resetAuto(); }));

  if (slides.length > 1) startAuto();

  // ── Renderizar productos destacados ──────────────────────
  const container = document.getElementById("featuredProducts");
  if (container && typeof PRODUCTS !== "undefined") {
    const featured = PRODUCTS.filter(p => p.featured).slice(0, 8);
    container.innerHTML = featured.map(p => productCardHTML(p)).join("");
  }

  // ── Size selector ─────────────────────────────────────────
  document.addEventListener("click", e => {
    if (e.target.classList.contains("size-tag")) {
      const siblings = e.target.closest(".product-sizes")?.querySelectorAll(".size-tag");
      siblings?.forEach(s => s.classList.remove("selected"));
      e.target.classList.add("selected");
    }
  });

});

// ── Generar HTML de tarjeta de producto ──────────────────────
function productCardHTML(p) {
  const discount = p.oldPrice ? calcDiscount(p.price, p.oldPrice) : null;
  const badge = p.badge
    ? `<span class="product-badge ${p.badgeType === 'sale' ? 'sale' : ''}">${p.badge}</span>`
    : "";

  const sizesHTML = p.sizes.slice(0, 5).map((s, i) =>
    `<span class="size-tag${i === 0 ? ' selected' : ''}" data-size="${s}">${s}</span>`
  ).join("");

  const priceHTML = p.oldPrice
    ? `<span class="price-current">${formatPrice(p.price)}</span>
       <span class="price-old">${formatPrice(p.oldPrice)}</span>
       <span class="price-discount">-${discount}%</span>`
    : `<span class="price-current">${formatPrice(p.price)}</span>`;

  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-card-img">
        <img src="${p.image}" alt="${p.name}"
             onerror="this.parentElement.style.background='#f0ece7';this.style.display='none'" />
        ${badge}
        <div class="product-actions">
          <button title="Vista rápida" onclick="quickView(${p.id})"><i class="fas fa-eye"></i></button>
          <button title="Favoritos"><i class="far fa-heart"></i></button>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">${priceHTML}</div>
        <div class="product-sizes">${sizesHTML}</div>
        <button class="btn-add-cart" onclick="addToCart(${p.id}, getSelectedSize(this))">
          <i class="fas fa-shopping-bag"></i> Agregar al carrito
        </button>
      </div>
    </div>
  `;
}

// Obtener talle seleccionado desde el botón
function getSelectedSize(btn) {
  const card = btn.closest(".product-card");
  const selected = card?.querySelector(".size-tag.selected");
  return selected?.dataset.size || null;
}

// Quick view (placeholder)
function quickView(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  showToast(`Vista rápida: ${p.name}`);
}

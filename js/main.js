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

// ── Quick View Modal ─────────────────────────────────────────
function quickView(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  // Crear modal si no existe
  if (!document.getElementById("quickViewModal")) {
    const modal = document.createElement("div");
    modal.id = "quickViewModal";
    modal.className = "qv-overlay";
    modal.innerHTML = `
      <div class="qv-modal">
        <button class="qv-close" id="qvClose" aria-label="Cerrar"><i class="fas fa-times"></i></button>
        <div class="qv-body">
          <div class="qv-img-col">
            <img id="qvImage" src="" alt="" />
            <span id="qvBadge" class="product-badge" style="display:none"></span>
          </div>
          <div class="qv-info-col">
            <div id="qvBrand" class="product-brand"></div>
            <h2 id="qvName" class="qv-name"></h2>
            <div id="qvPrice" class="product-price"></div>
            <p id="qvDesc" class="qv-desc"></p>
            <div class="qv-label">Talle</div>
            <div id="qvSizes" class="product-sizes"></div>
            <div class="qv-label" id="qvColorsLabel">Color</div>
            <div id="qvColors" class="qv-colors"></div>
            <button class="btn-add-cart qv-add-btn" id="qvAddBtn">
              <i class="fas fa-shopping-bag"></i> Agregar al carrito
            </button>
            <a id="qvWa" href="" target="_blank" class="qv-wa-btn">
              <i class="fab fa-whatsapp"></i> Consultar por WhatsApp
            </a>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);

    document.getElementById("qvClose").addEventListener("click", closeQuickView);
    modal.addEventListener("click", e => { if (e.target === modal) closeQuickView(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeQuickView(); });

    // Size selector dentro del modal
    modal.addEventListener("click", e => {
      if (e.target.classList.contains("size-tag")) {
        modal.querySelectorAll(".size-tag").forEach(s => s.classList.remove("selected"));
        e.target.classList.add("selected");
      }
      if (e.target.classList.contains("qv-color-tag")) {
        modal.querySelectorAll(".qv-color-tag").forEach(s => s.classList.remove("selected"));
        e.target.classList.add("selected");
      }
    });
  }

  // Poblar datos
  const discount = p.oldPrice ? calcDiscount(p.price, p.oldPrice) : null;

  document.getElementById("qvImage").src = p.image;
  document.getElementById("qvImage").alt = p.name;
  document.getElementById("qvBrand").textContent = p.brand;
  document.getElementById("qvName").textContent = p.name;
  document.getElementById("qvDesc").textContent = p.description || "";

  const badgeEl = document.getElementById("qvBadge");
  if (p.badge) {
    badgeEl.textContent = p.badge;
    badgeEl.className = `product-badge${p.badgeType === "sale" ? " sale" : ""}`;
    badgeEl.style.display = "block";
  } else {
    badgeEl.style.display = "none";
  }

  document.getElementById("qvPrice").innerHTML = p.oldPrice
    ? `<span class="price-current">${formatPrice(p.price)}</span>
       <span class="price-old">${formatPrice(p.oldPrice)}</span>
       <span class="price-discount">-${discount}%</span>`
    : `<span class="price-current">${formatPrice(p.price)}</span>`;

  document.getElementById("qvSizes").innerHTML = p.sizes.map((s, i) =>
    `<span class="size-tag${i === 0 ? " selected" : ""}" data-size="${s}">${s}</span>`
  ).join("");

  const colorsEl = document.getElementById("qvColors");
  const colorsLabel = document.getElementById("qvColorsLabel");
  if (p.colors && p.colors.length) {
    colorsEl.innerHTML = p.colors.map((c, i) =>
      `<span class="qv-color-tag${i === 0 ? " selected" : ""}">${c}</span>`
    ).join("");
    colorsEl.style.display = "flex";
    colorsLabel.style.display = "block";
  } else {
    colorsEl.style.display = "none";
    colorsLabel.style.display = "none";
  }

  document.getElementById("qvAddBtn").onclick = () => {
    const size = document.querySelector("#quickViewModal .size-tag.selected")?.dataset.size || p.sizes[0];
    addToCart(p.id, size);
    closeQuickView();
  };

  const waMsg = encodeURIComponent(`Hola! Quiero consultar sobre: ${p.name} (${p.brand}) - Precio: ${formatPrice(p.price)}`);
  document.getElementById("qvWa").href = `https://wa.me/543584650658?text=${waMsg}`;

  // Mostrar
  document.getElementById("quickViewModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeQuickView() {
  document.getElementById("quickViewModal")?.classList.remove("open");
  document.body.style.overflow = "";
}

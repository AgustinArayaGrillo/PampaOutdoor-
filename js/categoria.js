// ============================================================
// PAMPA OUTDOOR — Lógica página de Categoría
// ============================================================

document.addEventListener("DOMContentLoaded", () => {

  const params  = new URLSearchParams(window.location.search);
  const catParam = params.get("cat") || "all";

  // Mapa de nombres legibles
  const catNames = {
    all: "Todos los productos",
    camperas: "Camperas",
    softshell: "Camperas Softshell",
    hardshell: "Camperas Hardshell",
    pluma: "Camperas de Pluma",
    polar: "Polar / Fleece",
    pesca: "Pesca",
    "ropa-pesca": "Ropa de Pesca",
    "accesorios-pesca": "Accesorios de Pesca",
    calzado: "Calzado",
    trekking: "Calzado Trekking",
    trail: "Trail Running",
    botas: "Botas de Montaña",
    accesorios: "Accesorios"
  };

  // Setear título y breadcrumb
  const titleEl = document.getElementById("catalogTitle");
  const breadEl = document.getElementById("breadcrumbCat");
  const catLabel = catNames[catParam] || catParam;
  if (titleEl) titleEl.textContent = catLabel;
  if (breadEl) breadEl.textContent = catLabel;
  document.title = `${catLabel} | Pampa Outdoor`;

  // Estado de filtros
  let activeFilters = {
    maxPrice: 250000,
    brands: [],
    sizes: [],
    saleOnly: false,
    sort: "default"
  };

  // ── Abrir/cerrar grupos de filtro ──────────────────────────
  document.querySelectorAll(".filter-title").forEach(title => {
    title.closest(".filter-group").classList.add("open");
    title.addEventListener("click", () => {
      title.closest(".filter-group").classList.toggle("open");
    });
  });

  // ── Filtro precio ──────────────────────────────────────────
  const priceRange = document.getElementById("priceRange");
  const priceVal   = document.getElementById("priceRangeVal");
  priceRange?.addEventListener("input", () => {
    const v = +priceRange.value;
    priceVal.textContent = "$" + v.toLocaleString("es-AR");
    activeFilters.maxPrice = v;
    renderProducts();
  });

  // ── Filtro marca ───────────────────────────────────────────
  document.querySelectorAll(".filter-check input[type=checkbox]").forEach(cb => {
    if (cb.id === "filterSale") return;
    cb.addEventListener("change", () => {
      activeFilters.brands = [...document.querySelectorAll(".filter-check input:checked:not(#filterSale)")]
        .map(c => c.value);
      renderProducts();
    });
  });

  // ── Filtro talle ───────────────────────────────────────────
  document.querySelectorAll(".size-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
      activeFilters.sizes = [...document.querySelectorAll(".size-filter-btn.active")]
        .map(b => b.dataset.size);
      renderProducts();
    });
  });

  // ── Filtro solo ofertas ────────────────────────────────────
  document.getElementById("filterSale")?.addEventListener("change", e => {
    activeFilters.saleOnly = e.target.checked;
    renderProducts();
  });

  // ── Ordenar ────────────────────────────────────────────────
  document.getElementById("sortSelect")?.addEventListener("change", e => {
    activeFilters.sort = e.target.value;
    renderProducts();
  });

  // ── Toggle filtros mobile ──────────────────────────────────
  const sidebar = document.getElementById("filtersSidebar");
  document.getElementById("toggleFilters")?.addEventListener("click", () => {
    sidebar?.classList.toggle("open");
  });

  // ── Limpiar filtros ────────────────────────────────────────
  document.getElementById("clearFilters")?.addEventListener("click", resetAllFilters);

  // ── Render ─────────────────────────────────────────────────
  function getFiltered() {
    let list = [...PRODUCTS];

    // Por categoría URL
    if (catParam !== "all") {
      list = list.filter(p =>
        p.category === catParam ||
        p.subcategory === catParam
      );
    }

    // Por precio
    list = list.filter(p => p.price <= activeFilters.maxPrice);

    // Por marca
    if (activeFilters.brands.length) {
      list = list.filter(p => activeFilters.brands.includes(p.brand));
    }

    // Por talle
    if (activeFilters.sizes.length) {
      list = list.filter(p =>
        activeFilters.sizes.some(s => p.sizes.includes(s))
      );
    }

    // Solo ofertas
    if (activeFilters.saleOnly) {
      list = list.filter(p => p.oldPrice != null);
    }

    // Ordenar
    switch (activeFilters.sort) {
      case "price-asc":  list.sort((a,b) => a.price - b.price); break;
      case "price-desc": list.sort((a,b) => b.price - a.price); break;
      case "name":       list.sort((a,b) => a.name.localeCompare(b.name)); break;
      case "discount":
        list.sort((a,b) => {
          const da = a.oldPrice ? (a.oldPrice - a.price) / a.oldPrice : 0;
          const db = b.oldPrice ? (b.oldPrice - b.price) / b.oldPrice : 0;
          return db - da;
        });
        break;
    }

    return list;
  }

  function renderProducts() {
    const grid    = document.getElementById("catalogGrid");
    const noRes   = document.getElementById("noResults");
    const countEl = document.getElementById("resultsCount");
    if (!grid) return;

    const list = getFiltered();
    countEl && (countEl.textContent = `${list.length} producto${list.length !== 1 ? "s" : ""}`);

    if (list.length === 0) {
      grid.innerHTML = "";
      noRes && (noRes.style.display = "block");
      return;
    }
    noRes && (noRes.style.display = "none");
    grid.innerHTML = list.map(p => productCardHTML(p)).join("");
  }

  renderProducts();
});

// Accesible globalmente para el botón "Ver todos"
function resetAllFilters() {
  location.reload();
}

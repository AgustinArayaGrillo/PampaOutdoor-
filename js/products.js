// ============================================================
// PAMPA OUTDOOR — Base de productos
// Datos basados en catálogo real de la tienda
// ============================================================

const PRODUCTS = [

  // ── CAMPERAS ─────────────────────────────────────────────
  {
    id: 1,
    name: "Campera Softshell Mujer Vinson",
    brand: "Ansilta",
    category: "camperas",
    subcategory: "softshell",
    price: 89900,
    oldPrice: 112000,
    badge: "Sale",
    badgeType: "sale",
    sizes: ["XS","S","M","L","XL"],
    colors: ["Negro","Rojo","Gris"],
    image: "https://images.unsplash.com/flagged/photo-1595712137256-35a05bff0d9e?w=500&q=80",
    featured: true,
    description: "Campera softshell técnica para montaña. Resistente al viento y agua, ideal para actividades de alta montaña."
  },
  {
    id: 2,
    name: "Campera Pluma Down 700 Fill",
    brand: "Ansilta",
    category: "camperas",
    subcategory: "pluma",
    price: 178000,
    oldPrice: null,
    badge: "Nuevo",
    badgeType: "new",
    sizes: ["XS","S","M","L","XL","XXL"],
    colors: ["Negro","Naranja","Azul"],
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80",
    featured: true,
    description: "Campera de pluma con relleno 700 fill. Ultraliviana y compactable, máximo abrigo para bajas temperaturas."
  },
  {
    id: 3,
    name: "Campera Impermeable Omni-Tech",
    brand: "Columbia",
    category: "camperas",
    subcategory: "hardshell",
    price: 145000,
    oldPrice: 175000,
    badge: "Sale",
    badgeType: "sale",
    sizes: ["S","M","L","XL","XXL"],
    colors: ["Verde Oliva","Negro","Azul Marino"],
    image: "https://images.unsplash.com/photo-1548883354-d056ab7b441f?w=500&q=80",
    featured: true,
    description: "Campera impermeable con tecnología Omni-Tech. Sellado de costuras, capucha ajustable, bolsillos internos."
  },
  {
    id: 4,
    name: "Polar Fleece Synchilla",
    brand: "Patagonia",
    category: "camperas",
    subcategory: "polar",
    price: 78000,
    oldPrice: null,
    badge: null,
    badgeType: null,
    sizes: ["XS","S","M","L","XL"],
    colors: ["Gris","Azul Marino","Verde"],
    image: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=500&q=80",
    featured: true,
    description: "Polar clásico Synchilla de Patagonia. Tela suave y abrigada, ideal como capa intermedia en el monte."
  },

  // ── PESCA ─────────────────────────────────────────────────
  {
    id: 5,
    name: "Wader Neoprene 5mm Caña Alta",
    brand: "Trevo",
    category: "pesca",
    subcategory: "ropa-pesca",
    price: 118000,
    oldPrice: null,
    badge: "Nuevo",
    badgeType: "new",
    sizes: ["M","L","XL","XXL"],
    colors: ["Caqui","Verde"],
    image: "https://images.unsplash.com/photo-1545450660-3378a7f3a364?w=500&q=80",
    featured: true,
    description: "Wader de neoprene 5mm con bota integrada de goma. Ideal para pesca en ríos de aguas frías."
  },
  {
    id: 6,
    name: "Chaleco Pesca Multifunción Pro",
    brand: "Trevo",
    category: "pesca",
    subcategory: "accesorios-pesca",
    price: 52000,
    oldPrice: null,
    badge: null,
    badgeType: null,
    sizes: ["M","L","XL","XXL"],
    colors: ["Verde Oliva","Gris"],
    image: "https://images.unsplash.com/photo-1566528226211-090651acf06c?w=500&q=80",
    featured: true,
    description: "Chaleco con 12 bolsillos funcionales. Diseño ergonómico para llevar todo lo necesario para una jornada de pesca."
  },
  {
    id: 7,
    name: "Remera UV Protection 50+",
    brand: "Columbia",
    category: "pesca",
    subcategory: "ropa-pesca",
    price: 39000,
    oldPrice: 48000,
    badge: "Sale",
    badgeType: "sale",
    sizes: ["S","M","L","XL","XXL"],
    colors: ["Blanco","Celeste","Beige"],
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80",
    featured: false,
    description: "Remera manga larga con protección UV 50+. Tela transpirable y de secado rápido para pesca bajo el sol."
  },
  {
    id: 8,
    name: "Pantalón Pesca Convertible",
    brand: "Columbia",
    category: "pesca",
    subcategory: "ropa-pesca",
    price: 58000,
    oldPrice: null,
    badge: null,
    badgeType: null,
    sizes: ["S","M","L","XL","XXL"],
    colors: ["Beige","Verde","Gris"],
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80",
    featured: false,
    description: "Pantalón convertible a short con múltiples bolsillos. Tela rip-stop resistente al agua."
  },

  // ── CALZADO ───────────────────────────────────────────────
  {
    id: 9,
    name: "Bota Trekking Moab 3 Mid WP",
    brand: "Merrell",
    category: "calzado",
    subcategory: "trekking",
    price: 95000,
    oldPrice: 118000,
    badge: "Sale",
    badgeType: "sale",
    sizes: ["38","39","40","41","42","43","44","45"],
    colors: ["Marrón","Negro","Verde"],
    image: "https://images.unsplash.com/photo-1655976795408-92a8498838c2?w=500&q=80",
    featured: true,
    description: "La bota de trekking más vendida del mundo. Impermeable, suela Vibram, soporte tobillo."
  },
  {
    id: 10,
    name: "Zapatilla Speedcross 6 Trail",
    brand: "Salomon",
    category: "calzado",
    subcategory: "trail",
    price: 112000,
    oldPrice: null,
    badge: "Nuevo",
    badgeType: "new",
    sizes: ["38","39","40","41","42","43","44","45","46"],
    colors: ["Negro/Rojo","Azul/Naranja","Verde/Negro"],
    image: "https://images.unsplash.com/photo-1655976795374-6b519928f1e1?w=500&q=80",
    featured: true,
    description: "Zapatilla de trail running con agarre agresivo Contagrip. Diseñada para terrenos blandos y técnicos."
  },
  {
    id: 11,
    name: "Sandalia Teva Tirra",
    brand: "Teva",
    category: "calzado",
    subcategory: "sandalias",
    price: 68000,
    oldPrice: null,
    badge: null,
    badgeType: null,
    sizes: ["36","37","38","39","40","41","42"],
    colors: ["Negro","Azul","Naranja"],
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=500&q=80",
    featured: false,
    description: "Sandalia outdoor con sistema de ajuste de 4 puntos. Suela de goma de alto agarre."
  },
  {
    id: 12,
    name: "Bota Montaña Glacier XT",
    brand: "Salomon",
    category: "calzado",
    subcategory: "botas",
    price: 185000,
    oldPrice: null,
    badge: "Nuevo",
    badgeType: "new",
    sizes: ["39","40","41","42","43","44","45"],
    colors: ["Negro","Gris/Rojo"],
    image: "https://images.unsplash.com/photo-1510771463146-e89e6e86560e?w=500&q=80",
    featured: false,
    description: "Bota de alta montaña con forro Thinsulate. Compatible con crampones, para expediciones en nieve."
  },

  // ── ACCESORIOS ────────────────────────────────────────────
  {
    id: 13,
    name: "Mochila Talon 22 Litros",
    brand: "Salomon",
    category: "accesorios",
    subcategory: "mochilas",
    price: 132000,
    oldPrice: 158000,
    badge: "Sale",
    badgeType: "sale",
    sizes: ["Único"],
    colors: ["Negro","Naranja","Azul"],
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
    featured: false,
    description: "Mochila trail running 22L con sistema de hidratación 1.5L incluido. Liviana y ergonómica."
  },
  {
    id: 14,
    name: "Buff Tubular Merino Wool",
    brand: "Buff",
    category: "accesorios",
    subcategory: "accesorios",
    price: 18500,
    oldPrice: null,
    badge: null,
    badgeType: null,
    sizes: ["Único"],
    colors: ["Camuflaje","Negro","Naranja","Gris"],
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=500&q=80",
    featured: false,
    description: "Tubular de lana merino natural. Termorregulador, antibacterial y sin costuras. Uso multifunción."
  },
  {
    id: 15,
    name: "Gorra Omni-Shade UPF 50",
    brand: "Columbia",
    category: "accesorios",
    subcategory: "accesorios",
    price: 22000,
    oldPrice: null,
    badge: null,
    badgeType: null,
    sizes: ["Único"],
    colors: ["Caqui","Negro","Azul","Rojo"],
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&q=80",
    featured: false,
    description: "Gorra con protección solar UPF 50+. Tela transpirable, ideal para pesca y trekking."
  },
  {
    id: 16,
    name: "Mochila Bora 65 Litros",
    brand: "Ansilta",
    category: "accesorios",
    subcategory: "mochilas",
    price: 168000,
    oldPrice: null,
    badge: "Nuevo",
    badgeType: "new",
    sizes: ["S/M","M/L"],
    colors: ["Rojo","Verde","Azul"],
    image: "https://images.unsplash.com/photo-1622260614153-03223fb72052?w=500&q=80",
    featured: false,
    description: "Mochila técnica para trekking de varios días. Sistema de suspensión AirSpeed, 65 litros de capacidad."
  }
];

// Formatear precio en pesos argentinos
function formatPrice(price) {
  return "$" + price.toLocaleString("es-AR");
}

// Calcular descuento %
function calcDiscount(price, oldPrice) {
  return Math.round((1 - price / oldPrice) * 100);
}

// Filtrar por categoría
function getByCategory(cat) {
  return PRODUCTS.filter(p => p.category === cat || p.subcategory === cat);
}

// Filtrar por marca
function getByBrand(brand) {
  return PRODUCTS.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
}

// Buscar productos
function searchProducts(query) {
  const q = query.toLowerCase();
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description?.toLowerCase().includes(q)
  );
}

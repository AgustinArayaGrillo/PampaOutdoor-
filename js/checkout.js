// ============================================================
// PAMPA OUTDOOR — Checkout
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const cart = JSON.parse(localStorage.getItem("pampaCart")) || [];
  const emptyEl      = document.getElementById("checkoutEmpty");
  const contentEl    = document.getElementById("checkoutContent");
  const confirmEl    = document.getElementById("checkoutConfirm");

  // Carrito vacío
  if (cart.length === 0) {
    emptyEl.style.display    = "flex";
    contentEl.style.display  = "none";
    return;
  }

  renderOrderSummary(cart);

  // Mostrar / ocultar dirección según tipo de envío
  document.querySelectorAll('input[name="envio"]').forEach(radio => {
    radio.addEventListener("change", () => {
      const addressSection = document.getElementById("addressSection");
      addressSection.style.display = (radio.value !== "local") ? "flex" : "none";
      updateShippingCost(cart);
    });
  });

  // Recalcular total al cambiar envío
  document.querySelectorAll('input[name="envio"]').forEach(r =>
    r.addEventListener("change", () => updateShippingCost(cart))
  );

  // Submit del formulario
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    submitOrder(cart, contentEl, confirmEl);
  });
});

// --- Renderizar items en el resumen ---
function renderOrderSummary(cart) {
  const itemsEl = document.getElementById("orderItems");
  if (!itemsEl) return;

  itemsEl.innerHTML = cart.map(item => `
    <div class="order-item">
      <img src="${item.image}" alt="${item.name}"
           onerror="this.style.background='#f0ece7';this.src=''" />
      <div class="order-item-info">
        <span class="order-item-brand">${item.brand}</span>
        <span class="order-item-name">${item.name}</span>
        <span class="order-item-size">Talle: ${item.size} · Cant: ${item.qty}</span>
        <span class="order-item-price">${formatPrice(item.price * item.qty)}</span>
      </div>
    </div>
  `).join("");

  updateShippingCost(cart);
}

// --- Calcular y mostrar costos ---
function updateShippingCost(cart) {
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const selected = document.querySelector('input[name="envio"]:checked');

  let shippingCost = 0;
  let shippingText = "Gratis";

  if (selected?.value === "domicilio") {
    shippingCost = 5000;
    shippingText = formatPrice(5000);
  } else if (selected?.value === "nacional") {
    shippingCost = 8500;
    shippingText = formatPrice(8500);
  }

  // Envío gratis en compras > $150.000
  if (subtotal >= 150000 && shippingCost > 0) {
    shippingText = `<span style="text-decoration:line-through;color:#aaa;font-size:.8em">${formatPrice(shippingCost)}</span> Gratis`;
    shippingCost = 0;
  }

  const subtotalEl  = document.getElementById("orderSubtotal");
  const shippingEl  = document.getElementById("orderShipping");
  const totalEl     = document.getElementById("orderTotal");

  if (subtotalEl)  subtotalEl.textContent  = formatPrice(subtotal);
  if (shippingEl)  shippingEl.innerHTML    = shippingText;
  if (totalEl)     totalEl.textContent     = formatPrice(subtotal + shippingCost);
}

// --- Validación básica del formulario ---
function validateForm() {
  const required = document.querySelectorAll("#checkoutForm [required]");
  let valid = true;

  required.forEach(field => {
    field.classList.remove("error");
    if (!field.value.trim()) {
      field.classList.add("error");
      valid = false;
    }
  });

  // Validar email
  const emailField = document.querySelector('input[name="email"]');
  if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
    emailField.classList.add("error");
    valid = false;
  }

  // Validar dirección si el envío no es en local
  const envioSelected = document.querySelector('input[name="envio"]:checked');
  if (envioSelected?.value !== "local") {
    const addressFields = ["calle", "ciudad", "cp"];
    addressFields.forEach(name => {
      const f = document.querySelector(`input[name="${name}"]`);
      if (f && !f.value.trim()) {
        f.classList.add("error");
        valid = false;
      }
    });
  }

  if (!valid) {
    const firstError = document.querySelector(".error");
    firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return valid;
}

// --- Confirmar pedido ---
function submitOrder(cart, contentEl, confirmEl) {
  const orderNum = "PO-" + Date.now().toString().slice(-6);

  // Recopilar datos del formulario
  const nombre   = document.querySelector('[name="nombre"]')?.value.trim();
  const apellido = document.querySelector('[name="apellido"]')?.value.trim();
  const email    = document.querySelector('[name="email"]')?.value.trim();
  const telefono = document.querySelector('[name="telefono"]')?.value.trim();
  const notas    = document.querySelector('[name="notas"]')?.value.trim();

  const envioVal = document.querySelector('input[name="envio"]:checked')?.value;
  const pagoVal  = document.querySelector('input[name="pago"]:checked')?.value;

  const envioLabels = {
    local:     "Retiro en local (Gratis)",
    domicilio: "Envío en Río Cuarto ($5.000)",
    nacional:  "Envío nacional por Correo / OCA ($8.500)"
  };
  const pagoLabels = {
    transferencia: "Transferencia bancaria (Alias: PAMPA.OUTDOOR.RC)",
    mercadopago:   "Mercado Pago",
    efectivo:      "Efectivo en local",
    tarjeta:       "Tarjeta débito / crédito"
  };

  // Dirección si aplica
  let direccion = "";
  if (envioVal !== "local") {
    const calle = document.querySelector('[name="calle"]')?.value.trim();
    const ciudad = document.querySelector('[name="ciudad"]')?.value.trim();
    const provincia = document.querySelector('[name="provincia"]')?.value.trim();
    const cp = document.querySelector('[name="cp"]')?.value.trim();
    const refs = document.querySelector('[name="referencias"]')?.value.trim();
    direccion = `${calle}, ${ciudad}, ${provincia} (CP: ${cp})${refs ? " — " + refs : ""}`;
  }

  // Calcular totales
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shippingCosts = { local: 0, domicilio: 5000, nacional: 8500 };
  let shipping = shippingCosts[envioVal] || 0;
  if (subtotal >= 150000) shipping = 0;
  const total = subtotal + shipping;

  // Armar mensaje para WhatsApp
  const lineas = [
    `🛍️ *NUEVO PEDIDO WEB — ${orderNum}*`,
    ``,
    `👤 *Cliente*`,
    `• Nombre: ${nombre} ${apellido}`,
    `• Email: ${email}`,
    `• Teléfono: ${telefono}`,
    ``,
    `📦 *Productos*`,
    ...cart.map(i => `• ${i.brand} — ${i.name} | Talle: ${i.size} | Cant: ${i.qty} | ${formatPrice(i.price * i.qty)}`),
    ``,
    `💰 *Resumen*`,
    `• Subtotal: ${formatPrice(subtotal)}`,
    `• Envío: ${shipping === 0 ? "Gratis" : formatPrice(shipping)}`,
    `• *TOTAL: ${formatPrice(total)}*`,
    ``,
    `🚚 *Envío:* ${envioLabels[envioVal] || envioVal}`,
    direccion ? `📍 *Dirección:* ${direccion}` : "",
    `💳 *Forma de pago:* ${pagoLabels[pagoVal] || pagoVal}`,
    notas ? `\n📝 *Notas:* ${notas}` : "",
  ].filter(l => l !== "").join("\n");

  const waUrl = `https://wa.me/543584650658?text=${encodeURIComponent(lineas)}`;

  // Mostrar confirmación
  contentEl.style.display = "none";
  confirmEl.style.display = "flex";
  document.getElementById("orderNumber").textContent = orderNum;

  // Actualizar link de WhatsApp en la pantalla de confirmación
  const waBtn = confirmEl.querySelector("a[href*='wa.me']");
  if (waBtn) waBtn.href = waUrl;

  // Actualizar steps
  document.querySelectorAll(".step").forEach((s, i) => {
    if (i < 2) s.classList.add("done");
    if (i === 2) s.classList.add("active");
  });

  // Limpiar carrito y abrir WhatsApp automáticamente
  localStorage.removeItem("pampaCart");
  window.open(waUrl, "_blank");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

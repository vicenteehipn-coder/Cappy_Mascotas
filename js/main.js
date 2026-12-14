import { inventario } from "./Inventario.js";
import { productosImpresion3D } from "./Impresion3DData.js";
import { paquetesEspeciales } from "./PaquetesData.js";
import { Catalogo } from "./Catalogo.js";
import { Carrito } from "./Carrito.js";
import { ModalProducto } from "./ModalProducto.js";
import { Comunidad } from "./Comunidad.js";
import { cargarInventarioPersistente, GestorTienda } from "./GestorTienda.js";

const WHATSAPP_NUMEROS = {
  principal: "5215567420950",
  secundario: "5215532112036"
};

const PUNTO_REFERENCIA_ENVIO = "Metro San Cosme (Línea Azul, CDMX)";
const RADIO_GRATIS_KM = 1.2;

const pageType = document.body.dataset.page || "home";
const productsGrid = document.getElementById("productsGrid");
const packagesGrid = document.getElementById("packagesGrid");
const catalogCounter = document.getElementById("catalogCounter");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const productModal = document.getElementById("productModal");
const productModalBody = document.getElementById("productModalBody");

// Mascota Cappy (solo existe en index.html)
const petStage = document.getElementById("petStage");
const petAvatar = document.getElementById("petAvatar");
const petSpeech = document.getElementById("petSpeech");

const frasesMascota = [
  "¡Guau! Gracias por acariciarme 🐶",
  "¡Entregas gratis hasta 1.2 km de San Cosme! 📍",
  "¡Checa los 5 paquetes especiales! 🎁",
  "¡Hay rebajas en Descuentos! 🏷️",
  "¡Crea tu recuerdo en Impresión 3D! 🖨️"
];

function animarMascota(textoCustom = null) {
  if (!petAvatar || !petSpeech) return;
  petAvatar.classList.remove("happy");
  void petAvatar.offsetWidth;
  petAvatar.classList.add("happy");

  const frase = textoCustom || frasesMascota[Math.floor(Math.random() * frasesMascota.length)];
  petSpeech.textContent = frase;
}

if (petStage) {
  petStage.addEventListener("click", () => animarMascota());
}

// Estado de envío según distancia en km desde Metro San Cosme
let costoEnvioActual = 0;
let envioFueraDeZona = false;
let resumenEnvioTexto = `Gratis hasta ${RADIO_GRATIS_KM.toFixed(1)} km desde ${PUNTO_REFERENCIA_ENVIO} · Fuera de zona: Costo extra por entrega dependiendo la zona`;

function actualizarVistaCarrito(carrito) {
  cartCount.textContent = carrito.totalUnidades;
  const totalConEnvio = carrito.totalPrecio + (carrito.items.length > 0 ? costoEnvioActual : 0);
  cartTotalEl.textContent =
    carrito.items.length > 0 && envioFueraDeZona
      ? `$${totalConEnvio.toFixed(2)} MXN + envío por zona`
      : `$${totalConEnvio.toFixed(2)} MXN`;

  if (carrito.items.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-msg">Aún no agregas productos. ¡Explora la tienda!</p>`;
    return;
  }

  const etiquetaDerechaEnvio = envioFueraDeZona
    ? "Costo extra por entrega dependiendo la zona"
    : "Gratis";

  const envioFilaHTML = `
    <div class="cart-item" style="background:#EEF6FF;">
      <div>
        <strong>Envío (${PUNTO_REFERENCIA_ENVIO})</strong>
        <div style="font-size:0.78rem;color:#5E6A78;">${resumenEnvioTexto}</div>
      </div>
      <strong style="font-size:0.82rem;text-align:right;">${etiquetaDerechaEnvio}</strong>
    </div>
  `;

  cartItemsEl.innerHTML = carrito.items.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.nombre}</strong>
        <div style="font-size:0.82rem;color:#5E6A78;">
          ${item.detalle ? `${item.detalle} · ` : ""}$${item.precioUnitario.toFixed(2)} c/u
        </div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" data-clave="${item.clave}" data-delta="-1">-</button>
        <span>${item.cantidad}</span>
        <button class="qty-btn" data-clave="${item.clave}" data-delta="1">+</button>
      </div>
    </div>
  `).join("") + envioFilaHTML;
}

const carrito = new Carrito(WHATSAPP_NUMEROS.principal, actualizarVistaCarrito);

const inventarioActivo = cargarInventarioPersistente(inventario);
const fuenteProductos = pageType === "impresion" ? productosImpresion3D : inventarioActivo;
const modoCatalogo = pageType === "catalogo"
  ? "completo"
  : (pageType === "promociones"
      ? "promociones"
      : (pageType === "impresion" ? "impresion" : "recomendados"));

const catalogo = new Catalogo(fuenteProductos, productsGrid, catalogCounter, {
  modo: modoCatalogo,
  onAgregar: (producto, cantidad = 1) => {
    carrito.agregarProducto(producto, cantidad);
    animarMascota(`¡Agregaste ${cantidad} al pedido! 🦴`);
  },
  onVerDetalle: (producto) => {
    if (modalProducto) modalProducto.abrirProducto(producto);
  }
});

// Panel fácil para tu mamá (registrar ventas, agregar y quitar productos)
const gestorPanelEl = document.getElementById("gestorTiendaPanel");
if (gestorPanelEl && pageType !== "impresion") {
  const gestorTienda = new GestorTienda(
    gestorPanelEl,
    inventarioActivo,
    inventario,
    () => {
      catalogo.render(catalogo.filtroActual);
    }
  );
  gestorTienda.render();
}

const modalProducto = new ModalProducto(
  productModal,
  productModalBody,
  catalogo,
  (producto, cantidad) => {
    carrito.agregarProducto(producto, cantidad);
    animarMascota(`¡Agregaste ${cantidad} al pedido! 🦴`);
  },
  (paquete, cantidad) => {
    carrito.agregarPaquete(paquete, cantidad);
    animarMascota(`¡Paquete agregado con descuento! 🎁`);
  }
);

// Botón rápido para agregar recuerdo 3D desde imagen en impresion.html
const addCustom3dBtn = document.getElementById("addCustom3dBtn");
if (addCustom3dBtn) {
  addCustom3dBtn.addEventListener("click", () => {
    const baseRecuerdo = productosImpresion3D.find(p => p.id === 201);
    const notaInput = document.getElementById("petMemoryNote");
    const detalleExtra = notaInput && notaInput.value.trim() ? ` · ${notaInput.value.trim()}` : "";
    if (baseRecuerdo) {
      carrito.agregarProducto({
        ...baseRecuerdo,
        tamano: `${baseRecuerdo.tamano}${detalleExtra}`
      }, 1);
      animarMascota("¡Recuerdo 3D agregado al pedido! 🖨️");
    }
  });
}

// Renderizado de paquetes en paquetes.html
if (packagesGrid) {
  packagesGrid.innerHTML = paquetesEspeciales.map(pkg => pkg.crearTarjetaHTML()).join("");

  packagesGrid.addEventListener("click", (e) => {
    const addPkgBtn = e.target.closest('[data-action="add-package"]');
    if (addPkgBtn) {
      e.stopPropagation();
      const pkg = paquetesEspeciales.find(p => p.id === Number(addPkgBtn.dataset.id));
      if (pkg) {
        carrito.agregarPaquete(pkg, 1);
        animarMascota(`¡Paquete ${pkg.nombre} agregado! 🎁`);
      }
      return;
    }

    const card = e.target.closest("[data-package-id]");
    if (card) {
      const pkg = paquetesEspeciales.find(p => p.id === Number(card.dataset.packageId));
      if (pkg) modalProducto.abrirPaquete(pkg);
    }
  });
}

// Botones + y - dentro del carrito
cartItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".qty-btn");
  if (!btn) return;
  carrito.cambiarCantidad(btn.dataset.clave, Number(btn.dataset.delta));
});

// Filtros (en catalogo.html, promociones.html e impresion.html)
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    catalogo.render(btn.dataset.filter);
  });
});

// Abrir / Cerrar carrito
document.getElementById("openCartBtn").addEventListener("click", () => {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
});

function cerrarCarrito() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

document.getElementById("closeCartBtn").addEventListener("click", cerrarCarrito);
overlay.addEventListener("click", cerrarCarrito);

// Verificador de zona con radio de 1.2 km desde Metro San Cosme
const checkZoneBtn = document.getElementById("checkZoneBtn");
const distanceKmInput = document.getElementById("distanceKmInput");
const zoneStatusText = document.getElementById("zoneStatusText");

if (checkZoneBtn && distanceKmInput && zoneStatusText) {
  checkZoneBtn.addEventListener("click", () => {
    const km = parseFloat(distanceKmInput.value);
    if (Number.isNaN(km) || km < 0) {
      zoneStatusText.textContent = "Ingresa una distancia válida en km (por ejemplo, 0.8 o 1.5).";
      return;
    }

    if (km <= RADIO_GRATIS_KM) {
      costoEnvioActual = 0;
      envioFueraDeZona = false;
      resumenEnvioTexto = `${km.toFixed(1)} km desde ${PUNTO_REFERENCIA_ENVIO} · Entrega gratis (radio ${RADIO_GRATIS_KM.toFixed(1)} km)`;
      zoneStatusText.textContent = `✅ A ${km.toFixed(1)} km de Metro San Cosme: Entrega a domicilio SIN COSTO (dentro del radio de ${RADIO_GRATIS_KM.toFixed(1)} km).`;
    } else {
      costoEnvioActual = 0;
      envioFueraDeZona = true;
      resumenEnvioTexto = `${km.toFixed(1)} km desde ${PUNTO_REFERENCIA_ENVIO} · Costo extra por entrega dependiendo la zona`;
      zoneStatusText.textContent = `⚠️ A ${km.toFixed(1)} km de Metro San Cosme: Costo extra por entrega dependiendo la zona.`;
    }
    actualizarVistaCarrito(carrito);
  });
}

// Sección Opiniones y Sugerencias de productos (en index.html)
const comunidad = new Comunidad({
  whatsappNumeros: WHATSAPP_NUMEROS,
  onNotificarMascota: (msg) => animarMascota(msg)
});

const reviewsListEl = document.getElementById("reviewsList");
const suggestionsListEl = document.getElementById("suggestionsList");
const reviewForm = document.getElementById("reviewForm");
const suggestionForm = document.getElementById("suggestionForm");
const starPicker = document.getElementById("starPicker");
const sendSuggestionWaBtn = document.getElementById("sendSuggestionWaBtn");

let calificacionSeleccionada = 5;

if (starPicker) {
  starPicker.addEventListener("click", (e) => {
    const btn = e.target.closest(".star-btn");
    if (!btn) return;
    calificacionSeleccionada = Number(btn.dataset.star) || 5;
    starPicker.querySelectorAll(".star-btn").forEach((s) => {
      s.classList.toggle("active", Number(s.dataset.star) <= calificacionSeleccionada);
    });
  });
}

if (reviewForm) {
  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("reviewName").value;
    const mascota = document.getElementById("reviewPet").value;
    const comentario = document.getElementById("reviewComment").value;
    if (!comentario.trim()) return;

    comunidad.agregarOpinion({
      nombre,
      mascota,
      estrellas: calificacionSeleccionada,
      comentario
    });
    reviewForm.reset();
    calificacionSeleccionada = 5;
    starPicker?.querySelectorAll(".star-btn").forEach(s => s.classList.add("active"));
    comunidad.renderOpiniones(reviewsListEl);
  });
}

if (suggestionForm) {
  suggestionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("suggestionName").value;
    const producto = document.getElementById("suggestionProduct").value;
    const detalle = document.getElementById("suggestionDetail").value;
    if (!producto.trim()) return;

    comunidad.agregarSugerencia({ nombre, producto, detalle });
    suggestionForm.reset();
    comunidad.renderSugerencias(suggestionsListEl);
  });
}

if (sendSuggestionWaBtn) {
  sendSuggestionWaBtn.addEventListener("click", () => {
    const nombre = document.getElementById("suggestionName").value;
    const producto = document.getElementById("suggestionProduct").value;
    const detalle = document.getElementById("suggestionDetail").value;
    if (!producto.trim()) {
      return alert("Escribe primero qué producto te gustaría sugerir o pedir 🐾");
    }

    const sug = comunidad.agregarSugerencia({ nombre, producto, detalle });
    comunidad.renderSugerencias(suggestionsListEl);

    const selectEl = document.getElementById("whatsappContactSelect");
    const tipoContacto = selectEl ? selectEl.value : "principal";
    const url = comunidad.generarEnlaceWhatsAppSugerencia(sug, tipoContacto);
    window.open(url, "_blank");
  });
}

if (reviewsListEl) comunidad.renderOpiniones(reviewsListEl);
if (suggestionsListEl) comunidad.renderSugerencias(suggestionsListEl);

// Enviar pedido por WhatsApp usando el contacto seleccionado (principal o secundario)
document.getElementById("sendWhatsappBtn").addEventListener("click", () => {
  if (carrito.items.length === 0) {
    return alert("Agrega al menos un producto o paquete primero 🐾");
  }

  const selectEl = document.getElementById("whatsappContactSelect");
  const tipoContacto = selectEl ? selectEl.value : "principal";
  const numeroDestino = WHATSAPP_NUMEROS[tipoContacto] || WHATSAPP_NUMEROS.principal;

  let mensaje = "¡Hola Cappy Mascotas! 🐾 Me gustaría hacer el siguiente pedido:\n\n";
  carrito.items.forEach((item) => {
    const det = item.detalle ? ` (${item.detalle})` : "";
    mensaje += `• ${item.cantidad}x ${item.nombre}${det} — $${(item.precioUnitario * item.cantidad).toFixed(2)} MXN\n`;
  });

  const totalFinal = carrito.totalPrecio + costoEnvioActual;
  mensaje += `\n*Referencia:* ${PUNTO_REFERENCIA_ENVIO}`;
  mensaje += `\n*Envío:* ${resumenEnvioTexto}`;
  mensaje += `\n*Total estimado:* $${totalFinal.toFixed(2)} MXN\n¿Me confirmas disponibilidad para entrega?`;

  const url = `https://wa.me/${numeroDestino}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
});

if (productsGrid) {
  catalogo.render("todos");
}
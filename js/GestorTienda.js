import { Producto } from "./Producto.js";

const STORAGE_KEY = "cappy_mascotas_inventario_v1";
const SESSION_ADMIN_KEY = "cappy_mascotas_admin_unlocked";
const CLAVE_ADMIN = "Alvarito1123"; // <-- Cambia aquí la contraseña que quieran usar

export function cargarInventarioPersistente(inventarioBase) {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (!guardado) return [...inventarioBase];
    const lista = JSON.parse(guardado);
    if (!Array.isArray(lista) || lista.length === 0) return [...inventarioBase];
    return lista.map((item) => new Producto(item));
  } catch (err) {
    console.warn("No se pudo leer el inventario guardado, usando base:", err);
    return [...inventarioBase];
  }
}

export function guardarInventarioPersistente(productos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productos));
  } catch (err) {
    console.warn("No se pudo guardar el inventario en localStorage:", err);
  }
}

export function restablecerInventarioPersistente(inventarioBase) {
  localStorage.removeItem(STORAGE_KEY);
  return [...inventarioBase];
}

export class GestorTienda {
  constructor(contenedorEl, productos, inventarioBase, onActualizar) {
    this.contenedor = contenedorEl;
    this.productos = productos;
    this.inventarioBase = inventarioBase;
    this.onActualizar = onActualizar;
    this.desbloqueado = sessionStorage.getItem(SESSION_ADMIN_KEY) === "true";
  }

  render() {
    if (!this.contenedor) return;

    // Vista bloqueada para clientes normales
    if (!this.desbloqueado) {
      this.contenedor.innerHTML = `
        <div class="gestor-lock-bar" style="margin-bottom:16px;text-align:right;">
          <button type="button" id="abrirLoginAdminBtn" class="gestor-btn-secundario" style="font-size:0.85rem;padding:8px 14px;cursor:pointer;">
            🔒 Administrar inventario
          </button>
          <form id="formLoginAdmin" style="display:none;margin-top:10px;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:12px;padding:12px;max-width:340px;margin-left:auto;text-align:left;">
            <label style="display:block;font-size:0.88rem;font-weight:600;margin-bottom:6px;">
              Contraseña de administración:
            </label>
            <div style="display:flex;gap:8px;">
              <input type="password" id="inputClaveAdmin" placeholder="Ingresa la contraseña" style="flex:1;padding:8px;border:1px solid #CBD5E1;border-radius:8px;" required />
              <button type="submit" class="gestor-btn-primario" style="padding:8px 14px;cursor:pointer;">Entrar</button>
            </div>
            <p id="errorClaveAdmin" style="color:#DC2626;font-size:0.8rem;margin:6px 0 0;"></p>
          </form>
        </div>
      `;

      const abrirBtn = document.getElementById("abrirLoginAdminBtn");
      const formLogin = document.getElementById("formLoginAdmin");

      abrirBtn?.addEventListener("click", () => {
        formLogin.style.display = formLogin.style.display === "none" ? "block" : "none";
        document.getElementById("inputClaveAdmin")?.focus();
      });

      formLogin?.addEventListener("submit", (e) => {
        e.preventDefault();
        const valor = document.getElementById("inputClaveAdmin").value;
        if (valor === CLAVE_ADMIN) {
          this.desbloqueado = true;
          sessionStorage.setItem(SESSION_ADMIN_KEY, "true");
          this.render();
        } else {
          document.getElementById("errorClaveAdmin").textContent = "❌ Contraseña incorrecta.";
        }
      });
      return;
    }

    // Vista desbloqueada para ti y tu mamá
    const opcionesProductos = this.productos
      .map(
        (p) =>
          `<option value="${p.id}">#${p.id} · ${p.nombre} (Stock: ${p.stock} · $${p.precio})</option>`
      )
      .join("");

    this.contenedor.innerHTML = `
      <div class="gestor-box">
        <div class="gestor-top">
          <div>
            <h3>🛠️ Panel fácil de productos y ventas</h3>
            <p class="gestor-sub">
              Registra ventas (resta stock), agrega productos nuevos o quita artículos sin tocar código.
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="resetInvBtn" class="gestor-btn-secundario">
              ↩️ Volver al inventario original
            </button>
            <button type="button" id="bloquearAdminBtn" class="gestor-btn-secundario">
              🔒 Bloquear panel
            </button>
          </div>
        </div>

        <div class="gestor-grid">
          <!-- 1. Registrar venta -->
          <form id="formVentaFacil" class="gestor-card">
            <h4>1. Registrar una venta</h4>
            <label class="gestor-label">
              Producto vendido:
              <select id="ventaProductoSelect" class="gestor-input">${opcionesProductos}</select>
            </label>
            <label class="gestor-label">
              Cantidad vendida:
              <input id="ventaCantidadInput" type="number" min="1" value="1" class="gestor-input" required />
            </label>
            <button type="submit" class="gestor-btn-primario">✅ Restar del stock</button>
            <p id="mensajeVenta" class="gestor-msg"></p>
          </form>

          <!-- 2. Agregar producto -->
          <form id="formAgregarFacil" class="gestor-card">
            <h4>2. Agregar producto nuevo</h4>
            <label class="gestor-label">
              Nombre del producto:
              <input id="nuevoNombreInput" type="text" placeholder="Ej. Correa reflectante" class="gestor-input" required />
            </label>
            <div class="gestor-fila-2">
              <label class="gestor-label">
                Precio ($ MXN):
                <input id="nuevoPrecioInput" type="number" min="1" step="0.5" placeholder="85" class="gestor-input" required />
              </label>
              <label class="gestor-label">
                Piezas en stock:
                <input id="nuevoStockInput" type="number" min="0" value="1" class="gestor-input" required />
              </label>
            </div>
            <div class="gestor-fila-2">
              <label class="gestor-label">
                Para mascota:
                <select id="nuevaMascotaSelect" class="gestor-input">
                  <option value="Perro">Perro</option>
                  <option value="Gato">Gato</option>
                  <option value="Perro y Gato">Perro y Gato</option>
                </select>
              </label>
              <label class="gestor-label">
                Sección / Categoría:
                <select id="nuevaCategoriaSelect" class="gestor-input">
                  <option value="accesorios">Accesorios</option>
                  <option value="higiene">Higiene</option>
                  <option value="juguetes">Juguetes</option>
                  <option value="aditamentos">Aditamentos</option>
                  <option value="alimento">Alimento</option>
                  <option value="descanso">Descanso</option>
                </select>
              </label>
            </div>
            <label class="gestor-label">
              Tamaño o detalle (opcional):
              <input id="nuevoTamanoInput" type="text" placeholder="Ej. Mediano · Rojo" class="gestor-input" />
            </label>
            <button type="submit" class="gestor-btn-primario">➕ Agregar al catálogo</button>
            <p id="mensajeAgregar" class="gestor-msg"></p>
          </form>

          <!-- 3. Quitar producto -->
          <form id="formQuitarFacil" class="gestor-card">
            <h4>3. Quitar un producto</h4>
            <label class="gestor-label">
              Elige el producto a quitar:
              <select id="quitarProductoSelect" class="gestor-input">${opcionesProductos}</select>
            </label>
            <button type="submit" class="gestor-btn-peligro">🗑️ Quitar del catálogo</button>
            <p id="mensajeQuitar" class="gestor-msg"></p>
          </form>
        </div>
      </div>
    `;

    this.bindEventos();
  }

  bindEventos() {
    const formVenta = document.getElementById("formVentaFacil");
    const formAgregar = document.getElementById("formAgregarFacil");
    const formQuitar = document.getElementById("formQuitarFacil");
    const resetBtn = document.getElementById("resetInvBtn");
    const bloquearBtn = document.getElementById("bloquearAdminBtn");

    bloquearBtn?.addEventListener("click", () => {
      this.desbloqueado = false;
      sessionStorage.removeItem(SESSION_ADMIN_KEY);
      this.render();
    });

    formVenta?.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = Number(document.getElementById("ventaProductoSelect").value);
      const cantidad = Math.max(1, Number(document.getElementById("ventaCantidadInput").value) || 1);
      const msgEl = document.getElementById("mensajeVenta");

      const prod = this.productos.find((p) => p.id === id);
      if (!prod) return;

      if (prod.stock < cantidad) {
        msgEl.textContent = `⚠️ Solo hay ${prod.stock} pieza(s) de "${prod.nombre}".`;
        return;
      }

      prod.stock -= cantidad;
      guardarInventarioPersistente(this.productos);
      this.onActualizar(this.productos);
      this.render();
      document.getElementById("mensajeVenta").textContent =
        `✅ Venta registrada: -${cantidad} de "${prod.nombre}". Quedan ${prod.stock}.`;
    });

    formAgregar?.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nuevoNombreInput").value.trim();
      const precio = Number(document.getElementById("nuevoPrecioInput").value);
      const stock = Math.max(0, Number(document.getElementById("nuevoStockInput").value) || 0);
      const mascota = document.getElementById("nuevaMascotaSelect").value;
      const categoria = document.getElementById("nuevaCategoriaSelect").value;
      const tamano = document.getElementById("nuevoTamanoInput").value.trim();
      const msgEl = document.getElementById("mensajeAgregar");

      if (!nombre || precio <= 0) {
        msgEl.textContent = "⚠️ Escribe un nombre y un precio válido.";
        return;
      }

      const maxId = this.productos.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0);
      const nuevoProd = new Producto({
        id: maxId + 1,
        nombre,
        mascota,
        categoria,
        tamano,
        descripcion: `${nombre}${tamano ? ` (${tamano})` : ""} para ${mascota}.`,
        stock,
        precio,
        precioAnterior: null,
        promoTipo: "",
        imagen: "",
        emoji: "🐾"
      });

      this.productos.push(nuevoProd);
      guardarInventarioPersistente(this.productos);
      this.onActualizar(this.productos);
      this.render();
      document.getElementById("mensajeAgregar").textContent =
        `✅ Se agregó "${nombre}" al catálogo.`;
    });

    formQuitar?.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = Number(document.getElementById("quitarProductoSelect").value);
      const prod = this.productos.find((p) => p.id === id);
      if (!prod) return;

      const confirmar = window.confirm(`¿Seguro que quieres quitar "${prod.nombre}" del catálogo?`);
      if (!confirmar) return;

      const indice = this.productos.findIndex((p) => p.id === id);
      if (indice !== -1) {
        this.productos.splice(indice, 1);
      }

      guardarInventarioPersistente(this.productos);
      this.onActualizar(this.productos);
      this.render();
      document.getElementById("mensajeQuitar").textContent =
        `🗑️ Se quitó "${prod.nombre}" del catálogo.`;
    });

    resetBtn?.addEventListener("click", () => {
      const confirmar = window.confirm(
        "¿Quieres volver al inventario original y borrar ventas o productos agregados aquí?"
      );
      if (!confirmar) return;

      const restaurado = restablecerInventarioPersistente(this.inventarioBase);
      this.productos.length = 0;
      this.productos.push(...restaurado);
      guardarInventarioPersistente(this.productos);
      this.onActualizar(this.productos);
      this.render();
    });
  }
}
export class ModalProducto {
  constructor(modalEl, bodyEl, catalogo, onAgregarProducto, onAgregarPaquete) {
    this.modal = modalEl;
    this.body = bodyEl;
    this.catalogo = catalogo;
    this.onAgregarProducto = onAgregarProducto;
    this.onAgregarPaquete = onAgregarPaquete;
    this.modoActual = null; // "producto" | "paquete"
    this.entidadActual = null;
    this.cantidadSeleccionada = 1;

    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) this.cerrar();
    });

    this.body.addEventListener("click", (e) => {
      if (e.target.closest("#closeProductModal")) {
        this.cerrar();
        return;
      }

      const qtyBtn = e.target.closest("[data-modal-qty]");
      if (qtyBtn && this.entidadActual) {
        const maxStock = this.modoActual === "paquete"
          ? this.entidadActual.stockDisponible
          : this.entidadActual.stock;
        const delta = Number(qtyBtn.dataset.modalQty);
        this.cantidadSeleccionada = Math.max(1, Math.min(this.cantidadSeleccionada + delta, maxStock));
        const qtyVal = this.body.querySelector("#modalQtyValue");
        if (qtyVal) qtyVal.textContent = this.cantidadSeleccionada;
        return;
      }

      if (e.target.closest("#modalAddBtn") && this.entidadActual) {
        if (this.modoActual === "paquete" && typeof this.onAgregarPaquete === "function") {
          this.onAgregarPaquete(this.entidadActual, this.cantidadSeleccionada);
        } else if (this.modoActual === "producto" && typeof this.onAgregarProducto === "function") {
          this.onAgregarProducto(this.entidadActual, this.cantidadSeleccionada);
        }
        this.cerrar();
        return;
      }

      const relCard = e.target.closest("[data-related-id]");
      if (relCard && this.catalogo) {
        const relProd = this.catalogo.buscarPorId(Number(relCard.dataset.relatedId));
        if (relProd) this.abrirProducto(relProd);
      }
    });
  }

  abrirProducto(producto) {
    this.modoActual = "producto";
    this.entidadActual = producto;
    this.cantidadSeleccionada = 1;

    const relacionados = this.catalogo ? this.catalogo.obtenerRelacionados(producto, 6) : [];

    const stockAvisoHTML = producto.esUltimasPiezas
      ? `<div class="stock-alert">🔥 ${producto.etiquetaStock}</div>`
      : `<div class="product-meta">Disponible en inventario: ${producto.stock} piezas</div>`;

    const notaHTML = producto.nota
      ? `<p class="product-note">Nota importante: ${producto.nota}</p>`
      : "";

    const relacionadosHTML = relacionados.length > 0
      ? `
        <div class="related-section">
          <h3>Productos relacionados en ${producto.categoria}</h3>
          <p class="related-subtitle">Mostrando ${relacionados.length} ${relacionados.length === 1 ? "opción disponible" : "opciones disponibles"} de esta categoría</p>
          <div class="related-grid">
            ${relacionados.map(rel => `
              <div class="related-card" data-related-id="${rel.id}">
                <div class="related-thumb">${rel.visualHTML}</div>
                <div class="related-title">${rel.nombre}</div>
                ${rel.esUltimasPiezas ? `<div class="related-stock">🔥 ${rel.etiquetaStock}</div>` : ""}
                <div class="related-price">${rel.precioFormateado}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `
      : `
        <div class="related-section">
          <h3>Productos relacionados en ${producto.categoria}</h3>
          <p class="related-subtitle">Por ahora no hay más artículos disponibles en esta categoría.</p>
        </div>
      `;

    this.body.innerHTML = `
      <button class="modal-close-btn" id="closeProductModal" aria-label="Cerrar detalle">✕</button>
      <div class="amazon-detail-grid">
        <div class="amazon-gallery">${producto.visualHTML}</div>
        <div>
          <div class="amazon-breadcrumb">${producto.categoria} · ${producto.mascota}</div>
          <h2 class="amazon-title">${producto.nombre}</h2>
          ${stockAvisoHTML}
          <div class="amazon-price-box">
            <div class="amazon-price">${producto.precioFormateado}</div>
          </div>
          <p class="amazon-desc">${producto.descripcion}</p>
          ${notaHTML}
          <ul class="amazon-specs">
            <li><strong>Categoría:</strong> ${producto.categoria}</li>
            <li><strong>Tipo de mascota:</strong> ${producto.mascota}</li>
            ${producto.tamano ? `<li><strong>Tamaño / Presentación:</strong> ${producto.tamano}</li>` : ""}
          </ul>
          <div class="amazon-buy-row">
            <div class="qty-selector">
              <button type="button" data-modal-qty="-1">−</button>
              <span id="modalQtyValue">1</span>
              <button type="button" data-modal-qty="1">+</button>
            </div>
            <button type="button" class="modal-add-btn" id="modalAddBtn">
              Agregar al carrito 🛍️
            </button>
          </div>
        </div>
      </div>
      ${relacionadosHTML}
    `;

    this._mostrar();
  }

  abrirPaquete(paquete) {
    this.modoActual = "paquete";
    this.entidadActual = paquete;
    this.cantidadSeleccionada = 1;

    const stockAvisoHTML = paquete.esUltimasPiezas
      ? `<div class="stock-alert">🔥 ${paquete.etiquetaStock}</div>`
      : `<div class="product-meta">Disponibilidad del paquete: ${paquete.stockDisponible} combos listos</div>`;

    const sobreHTML = paquete.sobreRegalo
      ? `<li style="color:var(--secondary);font-weight:700;">🎁 Extra incluido: 1 sobre de regalo</li>`
      : "";

    const notaExtraHTML = paquete.notaExtra
      ? `<p class="product-note">${paquete.notaExtra}</p>`
      : "";

    const itemsIncluidosHTML = paquete.productosIncluidos.map(prod => {
      const alertaItem = prod.esUltimasPiezas ? ` · <span style="color:var(--urgent-text);font-weight:700;">${prod.etiquetaStock}</span>` : "";
      return `
        <div class="related-card" style="cursor:default;">
          <div class="related-thumb">${prod.visualHTML}</div>
          <div class="related-title">${prod.nombre}</div>
          <div style="font-size:0.76rem;color:var(--muted);">${prod.tamano || prod.categoria}${alertaItem}</div>
          <div class="related-price">${prod.precioFormateado}</div>
        </div>
      `;
    }).join("");

    this.body.innerHTML = `
      <button class="modal-close-btn" id="closeProductModal" aria-label="Cerrar detalle">✕</button>
      <div class="amazon-detail-grid">
        <div class="amazon-gallery">${paquete.visualHTML}</div>
        <div>
          <div class="amazon-breadcrumb">Paquete Especial · ${paquete.mascota}</div>
          <h2 class="amazon-title">${paquete.nombre}</h2>
          ${stockAvisoHTML}
          <div class="amazon-price-box">
            <div style="font-size:0.88rem;color:var(--muted);text-decoration:line-through;">
              Suma individual: ${paquete.precioOriginalFormateado}
            </div>
            <div class="amazon-price">
              ${paquete.precioFinalFormateado}
              <span style="font-size:0.9rem;background:#DCFCE7;color:#166534;padding:3px 9px;border-radius:999px;vertical-align:middle;margin-left:6px;">
                -${paquete.descuentoPorcentaje}% OFF (Ahorras $${paquete.montoAhorro.toFixed(2)})
              </span>
            </div>
          </div>
          <p class="amazon-desc">${paquete.descripcion}</p>
          ${notaExtraHTML}
          <ul class="amazon-specs">
            <li><strong>Artículos incluidos:</strong> ${paquete.productosIncluidos.length} productos</li>
            <li><strong>Descuento aplicado:</strong> ${paquete.descuentoPorcentaje}%</li>
            ${sobreHTML}
          </ul>
          <div class="amazon-buy-row">
            <div class="qty-selector">
              <button type="button" data-modal-qty="-1">−</button>
              <span id="modalQtyValue">1</span>
              <button type="button" data-modal-qty="1">+</button>
            </div>
            <button type="button" class="modal-add-btn" id="modalAddBtn" ${!paquete.hayStock ? "disabled" : ""}>
              Agregar paquete al carrito 🎁
            </button>
          </div>
        </div>
      </div>

      <div class="related-section">
        <h3>Productos incluidos en este paquete</h3>
        <p class="related-subtitle">Todos estos artículos se agregan juntos con tu descuento de ${paquete.descuentoPorcentaje}% ya aplicado</p>
        <div class="related-grid">
          ${itemsIncluidosHTML}
        </div>
      </div>
    `;

    this._mostrar();
  }

  _mostrar() {
    this.modal.classList.add("open");
    this.modal.setAttribute("aria-hidden", "false");
    this.body.scrollTop = 0;
  }

  cerrar() {
    this.modal.classList.remove("open");
    this.modal.setAttribute("aria-hidden", "true");
    this.entidadActual = null;
    this.modoActual = null;
  }
}
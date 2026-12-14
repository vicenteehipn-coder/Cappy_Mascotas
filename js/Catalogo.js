export class Catalogo {
  constructor(productos, contenedorGrid, contenedorContador, { modo = "completo", onAgregar, onVerDetalle } = {}) {
    this.productos = productos;
    this.grid = contenedorGrid;
    this.contadorEl = contenedorContador;
    this.modo = modo; // "recomendados" | "completo" | "promociones" | "impresion"
    this.onAgregar = onAgregar;
    this.onVerDetalle = onVerDetalle;
    this.filtroActual = "todos";

    if (this.grid) {
      this.grid.addEventListener("click", (e) => {
        const addBtn = e.target.closest('[data-action="add"]');
        if (addBtn) {
          e.stopPropagation();
          const prod = this.buscarPorId(Number(addBtn.dataset.id));
          if (prod && typeof this.onAgregar === "function") {
            this.onAgregar(prod, 1);
          }
          return;
        }

        const card = e.target.closest(".product-card");
        if (card && typeof this.onVerDetalle === "function") {
          const prod = this.buscarPorId(Number(card.dataset.productId));
          if (prod) this.onVerDetalle(prod);
        }
      });
    }
  }

  buscarPorId(id) {
    return this.productos.find(p => p.id === id);
  }

  obtenerRelacionados(productoActual, limite = 6) {
    return this.productos
      .filter(p => p.hayStock && p.id !== productoActual.id && p.categoria === productoActual.categoria)
      .slice(0, limite);
  }

  obtenerRecomendadosTop12() {
    return [...this.productos]
      .filter(p => p.hayStock)
      .sort((a, b) => b.pedidos - a.pedidos)
      .slice(0, 12);
  }

  obtenerFiltrados(filtro = this.filtroActual) {
    const disponibles = this.productos.filter(p => p.hayStock);

    if (this.modo === "recomendados") {
      return this.obtenerRecomendadosTop12();
    }

    if (this.modo === "promociones") {
      const descuentos = disponibles.filter(p => Boolean(p.esPromocion || p.enPromocion));
      if (filtro === "todos") return descuentos;
      return descuentos.filter(p => p.promoTipo === filtro);
    }

    if (this.modo === "impresion") {
      if (filtro === "todos") return disponibles;
      if (filtro === "recuerdo-imagen") {
        return disponibles.filter(p => p.nombre.toLowerCase().includes("imagen"));
      }
      if (filtro === "llaveros-plaquitas") {
        return disponibles.filter(p => p.nombre.toLowerCase().includes("llavero") || p.nombre.toLowerCase().includes("plaquita"));
      }
      if (filtro === "marcos-figuras") {
        return disponibles.filter(p => p.nombre.toLowerCase().includes("marco") || p.nombre.toLowerCase().includes("figura"));
      }
      if (filtro === "accesorios-3d") {
        return disponibles.filter(p =>
          p.nombre.toLowerCase().includes("cuchara") ||
          p.nombre.toLowerCase().includes("portabolsas") ||
          p.nombre.toLowerCase().includes("soporte")
        );
      }
      return disponibles;
    }

    if (filtro === "todos") return disponibles;
    if (filtro === "ultimas-piezas") return disponibles.filter(p => p.esUltimasPiezas);
    return disponibles.filter(p => p.categoria === filtro);
  }

  render(filtro = this.filtroActual) {
    if (!this.grid) return;
    this.filtroActual = filtro;
    const lista = this.obtenerFiltrados(filtro);

    if (this.contadorEl) {
      if (this.modo === "recomendados") {
        this.contadorEl.textContent = `Top ${lista.length} artículos más solicitados · Haz clic en cualquiera para ver detalles`;
      } else if (this.modo === "promociones") {
        this.contadorEl.textContent = `Mostrando ${lista.length} ${lista.length === 1 ? "descuento disponible" : "descuentos disponibles"}`;
      } else {
        this.contadorEl.textContent = `Mostrando ${lista.length} ${lista.length === 1 ? "producto disponible" : "productos disponibles"}`;
      }
    }

    if (lista.length === 0) {
      this.grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#5E6A78;padding:24px;">No hay productos en este filtro por el momento.</p>`;
      return;
    }

    this.grid.innerHTML = lista.map(prod => prod.crearTarjetaHTML()).join("");
  }
}
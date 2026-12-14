export class Paquete {
  constructor({
    id,
    nombre,
    etiqueta = "Combo Especial",
    mascota = "Perro",
    descripcion = "",
    productosIncluidos = [], // Array de instancias de Producto
    descuentoPorcentaje = 7, // 7 o 10 según lo acordado
    sobreRegalo = false,
    notaExtra = "",
    emoji = "🎁",
    imagen = ""
  }) {
    this.id = id;
    this.nombre = nombre;
    this.etiqueta = etiqueta;
    this.mascota = mascota;
    this.descripcion = descripcion;
    this.productosIncluidos = productosIncluidos;
    this.descuentoPorcentaje = Number(descuentoPorcentaje);
    this.sobreRegalo = Boolean(sobreRegalo);
    this.notaExtra = notaExtra;
    this.emoji = emoji;
    this.imagen = imagen;
  }

  // Suma individual de los productos incluidos
  get precioOriginal() {
    return this.productosIncluidos.reduce((acc, prod) => acc + Number(prod.precio || 0), 0);
  }

  get montoAhorro() {
    return this.precioOriginal * (this.descuentoPorcentaje / 100);
  }

  // Precio final ya con el descuento aplicado
  get precioFinal() {
    return Math.round((this.precioOriginal - this.montoAhorro) * 100) / 100;
  }

  // El stock máximo disponible del paquete depende del artículo incluido con menor existencia
  get stockDisponible() {
    if (!this.productosIncluidos.length) return 0;
    return Math.min(...this.productosIncluidos.map(p => Number(p.stock || 0)));
  }

  get hayStock() {
    return this.stockDisponible > 0;
  }

  get esUltimasPiezas() {
    return this.hayStock && this.stockDisponible < 10;
  }

  get etiquetaStock() {
    if (!this.hayStock) return "Agotado por falta de stock en algún artículo";
    if (this.stockDisponible === 1) return "Queda solo 1 paquete disponible";
    if (this.stockDisponible < 10) return `Últimos ${this.stockDisponible} paquetes disponibles`;
    return "";
  }

  get precioFinalFormateado() {
    return `$${this.precioFinal.toFixed(2)} MXN`;
  }

  get precioOriginalFormateado() {
    return `$${this.precioOriginal.toFixed(2)} MXN`;
  }

  get visualHTML() {
    return this.imagen
      ? `<img src="${this.imagen}" alt="${this.nombre}" class="product-img" />`
      : `<span>${this.emoji}</span>`;
  }

  crearTarjetaHTML() {
    const alertaHTML = this.esUltimasPiezas
      ? `<div class="stock-alert">🔥 ${this.etiquetaStock}</div>`
      : (!this.hayStock ? `<div class="stock-alert">${this.etiquetaStock}</div>` : "");

    const regaloHTML = this.sobreRegalo
      ? `<p class="product-meta" style="color:var(--secondary);">🎁 Incluye 1 sobre de regalo</p>`
      : `<p class="product-meta">${this.productosIncluidos.length} artículos incluidos · ${this.descuentoPorcentaje}% OFF</p>`;

    return `
      <article class="product-card" data-package-id="${this.id}">
        <div>
          <div class="product-thumb">
            <span class="badge-cat">${this.descuentoPorcentaje}% Descuento</span>
            <span class="badge-pet">${this.mascota}</span>
            ${this.visualHTML}
          </div>
          ${alertaHTML}
          <h3>${this.nombre}</h3>
          ${regaloHTML}
        </div>
        <div class="product-bottom">
          <div>
            <div style="font-size:0.78rem;color:var(--muted);text-decoration:line-through;">${this.precioOriginalFormateado}</div>
            <span class="price">${this.precioFinalFormateado}</span>
          </div>
          <button class="add-btn" data-action="add-package" data-id="${this.id}" ${!this.hayStock ? "disabled" : ""}>
            ${this.hayStock ? "+ Agregar paquete" : "Agotado"}
          </button>
        </div>
      </article>
    `;
  }
}
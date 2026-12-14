export class Producto {
  constructor({
    id,
    nombre,
    mascota = "Perro y Gato",
    categoria = "accesorios",
    tamano = "",
    descripcion = "",
    nota = "",
    stock = 0,
    pedidos = 0,
    precio = 0,
    precioAnterior = null,
    promoTipo = "", // "" | "danado" | "baja-rotacion"
    enPromocion = false,
    imagen = "",
    emoji = "🐾"
  }) {
    this.id = id;
    this.nombre = nombre;
    this.mascota = mascota;
    this.categoria = categoria;
    this.tamano = tamano;
    this.descripcion = descripcion;
    this.nota = nota;
    this.stock = Number(stock);
    this.pedidos = Number(pedidos);
    this.precio = Number(precio);
    this.precioAnterior = precioAnterior !== null ? Number(precioAnterior) : null;
    this.promoTipo = promoTipo || (enPromocion ? "baja-rotacion" : "");
    this.imagen = imagen;
    this.emoji = emoji;
  }

  get hayStock() {
    return this.stock > 0;
  }

  get esUltimasPiezas() {
    return this.stock > 0 && this.stock < 10;
  }

  get esPromocion() {
    return Boolean(this.promoTipo);
  }

  get etiquetaStock() {
    if (!this.hayStock) return "Agotado";
    if (this.stock === 1) return "Queda solo 1 pieza";
    if (this.stock < 10) return `Últimas ${this.stock} piezas`;
    return "";
  }

  get precioFormateado() {
    return `$${this.precio.toFixed(2)} MXN`;
  }

  get precioAnteriorFormateado() {
    return this.precioAnterior !== null ? `$${this.precioAnterior.toFixed(2)} MXN` : "";
  }

  get visualHTML() {
    return this.imagen
      ? `<img src="${this.imagen}" alt="${this.nombre}" class="product-img" />`
      : `<span>${this.emoji}</span>`;
  }

  crearTarjetaHTML() {
    const alertaHTML = this.esUltimasPiezas
      ? `<div class="stock-alert">🔥 ${this.etiquetaStock}</div>`
      : (!this.hayStock ? `<div class="stock-alert">Agotado</div>` : "");

    const metaHTML = this.tamano
      ? `<p class="product-meta">Tamaño / Detalle: ${this.tamano}</p>`
      : "";

    const notaHTML = this.nota
      ? `<p class="product-note">Nota: ${this.nota}</p>`
      : "";

    const precioHTML = this.precioAnterior !== null
      ? `
        <div>
          <div style="font-size:0.78rem;color:var(--muted);text-decoration:line-through;">${this.precioAnteriorFormateado}</div>
          <span class="price">${this.precioFormateado}</span>
        </div>
      `
      : `<span class="price">${this.precioFormateado}</span>`;

    return `
      <article class="product-card" data-product-id="${this.id}">
        <div>
          <div class="product-thumb">
            <span class="badge-cat">${this.categoria}</span>
            <span class="badge-pet">${this.mascota}</span>
            ${this.visualHTML}
          </div>
          ${alertaHTML}
          <h3>${this.nombre}</h3>
          ${metaHTML}
          ${notaHTML}
        </div>
        <div class="product-bottom">
          ${precioHTML}
          <button class="add-btn" data-action="add" data-id="${this.id}" ${!this.hayStock ? "disabled" : ""}>
            ${this.hayStock ? "+ Agregar" : "Agotado"}
          </button>
        </div>
      </article>
    `;
  }
}
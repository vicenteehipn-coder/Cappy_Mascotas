export class Carrito {
  constructor(whatsappNumber, onCambioCallback = null) {
    this.whatsappNumber = whatsappNumber;
    this.items = []; // { clave, tipo: "producto" | "paquete", item, nombre, detalle, precioUnitario, stockMax, cantidad }
    this.onCambio = onCambioCallback;
  }

  agregarProducto(producto, cantidad = 1) {
    if (!producto || !producto.hayStock) return;
    const cantAgregar = Math.max(1, Math.min(Number(cantidad) || 1, producto.stock));
    const clave = `prod-${producto.id}`;

    const existente = this.items.find(i => i.clave === clave);
    if (existente) {
      existente.cantidad = Math.min(existente.cantidad + cantAgregar, existente.stockMax);
    } else {
      this.items.push({
        clave,
        tipo: "producto",
        nombre: producto.nombre,
        detalle: producto.tamano || producto.categoria,
        precioUnitario: Number(producto.precio),
        stockMax: Number(producto.stock),
        cantidad: cantAgregar
      });
    }
    this._notificar();
  }

  agregarPaquete(paquete, cantidad = 1) {
    if (!paquete || !paquete.hayStock) return;
    const cantAgregar = Math.max(1, Math.min(Number(cantidad) || 1, paquete.stockDisponible));
    const clave = `pkg-${paquete.id}`;
    const extraTexto = paquete.sobreRegalo ? " + 1 sobre regalo" : "";

    const existente = this.items.find(i => i.clave === clave);
    if (existente) {
      existente.cantidad = Math.min(existente.cantidad + cantAgregar, existente.stockMax);
    } else {
      this.items.push({
        clave,
        tipo: "paquete",
        nombre: `Paquete ${paquete.nombre}`,
        detalle: `${paquete.descuentoPorcentaje}% desc.${extraTexto}`,
        precioUnitario: Number(paquete.precioFinal), // Ya incluye el descuento aplicado
        stockMax: Number(paquete.stockDisponible),
        cantidad: cantAgregar
      });
    }
    this._notificar();
  }

  cambiarCantidad(clave, delta) {
    const index = this.items.findIndex(i => i.clave === clave);
    if (index === -1) return;

    const item = this.items[index];
    const nuevaCantidad = item.cantidad + delta;

    if (nuevaCantidad <= 0) {
      this.items.splice(index, 1);
    } else if (nuevaCantidad <= item.stockMax) {
      item.cantidad = nuevaCantidad;
    }
    this._notificar();
  }

  get totalUnidades() {
    return this.items.reduce((acc, item) => acc + item.cantidad, 0);
  }

  get totalPrecio() {
    return this.items.reduce((acc, item) => acc + item.precioUnitario * item.cantidad, 0);
  }

  generarEnlaceWhatsApp() {
    if (this.items.length === 0) return null;

    let mensaje = "¡Hola Cappy Mascotas! 🐾 Me gustaría hacer el siguiente pedido:\n\n";
    this.items.forEach((item) => {
      const det = item.detalle ? ` (${item.detalle})` : "";
      mensaje += `• ${item.cantidad}x ${item.nombre}${det} — $${(item.precioUnitario * item.cantidad).toFixed(2)} MXN\n`;
    });
    mensaje += `\n*Total estimado:* $${this.totalPrecio.toFixed(2)} MXN\n¿Me confirmas disponibilidad para entrega?`;

    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(mensaje)}`;
  }

  _notificar() {
    if (typeof this.onCambio === "function") {
      this.onCambio(this);
    }
  }
}
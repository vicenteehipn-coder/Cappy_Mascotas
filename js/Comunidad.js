export class Comunidad {
  constructor({
    opinionesKey = "cappy_opiniones_v1",
    sugerenciasKey = "cappy_sugerencias_v1",
    whatsappNumeros = { principal: "5215567420950", secundario: "5215532112036" },
    onNotificarMascota = null
  } = {}) {
    this.opinionesKey = opinionesKey;
    this.sugerenciasKey = sugerenciasKey;
    this.whatsappNumeros = whatsappNumeros;
    this.onNotificarMascota = onNotificarMascota;

    this.opiniones = this._cargar(this.opinionesKey, []);
    this.sugerencias = this._cargar(this.sugerenciasKey, []);
  }

  _cargar(clave, fallback) {
    try {
      const guardado = localStorage.getItem(clave);
      return guardado ? JSON.parse(guardado) : fallback;
    } catch {
      return fallback;
    }
  }

  _guardar(clave, datos) {
    try {
      localStorage.setItem(clave, JSON.stringify(datos));
    } catch {
      // Ignorar si el navegador bloquea storage
    }
  }

  agregarOpinion({ nombre, mascota, estrellas, comentario }) {
    const nueva = {
      id: Date.now(),
      nombre: nombre.trim() || "Vecino Cappy",
      mascota: mascota.trim() || "Mascota feliz",
      estrellas: Math.max(1, Math.min(5, Number(estrellas) || 5)),
      comentario: comentario.trim(),
      fecha: "Hoy"
    };
    this.opiniones.unshift(nueva);
    this._guardar(this.opinionesKey, this.opiniones);
    if (typeof this.onNotificarMascota === "function") {
      this.onNotificarMascota("¡Gracias por compartir tu opinión! 🐾💛");
    }
    return nueva;
  }

  agregarSugerencia({ nombre, producto, detalle }) {
    const nueva = {
      id: Date.now(),
      nombre: nombre.trim() || "Cliente",
      producto: producto.trim(),
      detalle: detalle.trim(),
      fecha: "Hoy"
    };
    this.sugerencias.unshift(nueva);
    this._guardar(this.sugerenciasKey, this.sugerencias);
    if (typeof this.onNotificarMascota === "function") {
      this.onNotificarMascota("¡Sugerencia anotada para el próximo surtido! 📝");
    }
    return nueva;
  }

  generarEnlaceWhatsAppSugerencia(sugerencia, tipoContacto = "principal") {
    const numero = this.whatsappNumeros[tipoContacto] || this.whatsappNumeros.principal;
    const mensaje =
      `¡Hola Cappy Mascotas! 🐾 Me gustaría sugerir o pedir un producto que no vi en stock:\n\n` +
      `• *Producto buscado:* ${sugerencia.producto}\n` +
      (sugerencia.detalle ? `• *Detalles / Raza / Tamaño:* ${sugerencia.detalle}\n` : "") +
      `• *Nombre:* ${sugerencia.nombre}\n\n` +
      `¿Me avisan cuando lo tengan disponible?`;
    return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  }

  renderOpiniones(contenedorEl) {
    if (!contenedorEl) return;
    if (this.opiniones.length === 0) {
      contenedorEl.innerHTML = `<p class="empty-msg">Aún no hay opiniones publicadas. ¡Sé el primero en compartir cómo le fue a tu mascota! 🐶</p>`;
      return;
    }

    contenedorEl.innerHTML = this.opiniones.map(op => {
      const estrellasStr = "★".repeat(op.estrellas) + "☆".repeat(5 - op.estrellas);
      return `
        <article class="review-card">
          <div class="review-top">
            <div>
              <strong>${this._escaparHTML(op.nombre)}</strong>
              <span class="review-pet">🐾 ${this._escaparHTML(op.mascota)}</span>
            </div>
            <span class="review-stars" aria-label="${op.estrellas} de 5 estrellas">${estrellasStr}</span>
          </div>
          <p class="review-body">"${this._escaparHTML(op.comentario)}"</p>
          <span class="review-date">${this._escaparHTML(op.fecha)}</span>
        </article>
      `;
    }).join("");
  }

  renderSugerencias(contenedorEl) {
    if (!contenedorEl) return;
    if (this.sugerencias.length === 0) {
      contenedorEl.innerHTML = `<p class="empty-msg">¿Buscas algún producto que no esté en existencia? Escríbelo arriba y lo tomamos en cuenta. 📝</p>`;
      return;
    }

    contenedorEl.innerHTML = this.sugerencias.slice(0, 5).map(sug => `
      <div class="suggestion-pill-item">
        <div>
          <strong>🔎 ${this._escaparHTML(sug.producto)}</strong>
          ${sug.detalle ? `<p>${this._escaparHTML(sug.detalle)}</p>` : ""}
          <span>Pedido por ${this._escaparHTML(sug.nombre)} · ${this._escaparHTML(sug.fecha)}</span>
        </div>
      </div>
    `).join("");
  }

  _escaparHTML(texto) {
    return String(texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
}
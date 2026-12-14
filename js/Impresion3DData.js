import { Producto } from "./Producto.js";

export const productosImpresion3D = [
  // Impresión 3D a base de una imagen (recuerdo personalizado)
  new Producto({
    id: 201,
    nombre: "Recuerdo 3D desde Imagen (Chico)",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Chico · ~6 cm alto",
    descripcion: "Transformamos la foto o imagen de tu perro en una pieza impresa en 3D para conservar su recuerdo o regalar.",
    stock: 20,
    pedidos: 50,
    precio: 95,
    emoji: "🖼️"
  }),
  new Producto({
    id: 202,
    nombre: "Recuerdo 3D desde Imagen (Mediano)",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Mediano · ~10 cm alto",
    descripcion: "Pieza 3D elaborada a partir de una imagen de tu perro con mayor detalle y presencia para repisa o escritorio.",
    stock: 20,
    pedidos: 48,
    precio: 145,
    emoji: "🖼️"
  }),
  new Producto({
    id: 203,
    nombre: "Recuerdo 3D desde Imagen (Grande)",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Grande · ~14 cm alto",
    descripcion: "Formato grande a base de imagen para un recuerdo conmemorativo o regalo especial de tu mascota.",
    stock: 15,
    pedidos: 35,
    precio: 210,
    emoji: "🖼️"
  }),

  // Llaveros silueta / carita de perro
  new Producto({
    id: 204,
    nombre: "Llavero Silueta / Carita de Perro",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Chico (4 cm)",
    descripcion: "Llavero ligero impreso en 3D con silueta o carita canina, ideal para llaves o mochila.",
    stock: 8,
    pedidos: 44,
    precio: 55,
    emoji: "🔑"
  }),
  new Producto({
    id: 205,
    nombre: "Llavero Silueta / Carita de Perro",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Mediano (6 cm)",
    descripcion: "Llavero de tamaño mediano con mejor definición de rasgos y argolla resistente.",
    stock: 7,
    pedidos: 39,
    precio: 75,
    emoji: "🔑"
  }),
  new Producto({
    id: 206,
    nombre: "Llavero Silueta / Carita de Perro",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Grande (8 cm)",
    descripcion: "Llavero grande de alto contraste visual para destacar la silueta o raza de tu perro.",
    stock: 5,
    pedidos: 25,
    precio: 95,
    emoji: "🔑"
  }),

  // Plaquitas de identificación 3D
  new Producto({
    id: 207,
    nombre: "Plaquita de Identificación 3D",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Chica (~2.8 cm · Raza chica / cachorro)",
    descripcion: "Plaquita ligera para collar pensada en cachorros o perros de talla chica.",
    stock: 8,
    pedidos: 37,
    precio: 50,
    emoji: "🏷️"
  }),
  new Producto({
    id: 208,
    nombre: "Plaquita de Identificación 3D",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Mediana (~3.5 cm · Raza mediana)",
    descripcion: "Plaquita resistente para perros de talla mediana con espacio para datos de contacto.",
    stock: 6,
    pedidos: 33,
    precio: 65,
    emoji: "🏷️"
  }),
  new Producto({
    id: 209,
    nombre: "Plaquita de Identificación 3D",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Grande (~4.2 cm · Raza grande)",
    descripcion: "Plaquita de mayor tamaño y lectura clara para perros de raza grande.",
    stock: 4,
    pedidos: 22,
    precio: 80,
    emoji: "🏷️"
  }),

  // Marcos para foto temáticos de raza
  new Producto({
    id: 210,
    nombre: "Marco para Foto Temático de Raza",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "10×15 cm (4×6 in)",
    descripcion: "Marco impreso en 3D con detalles caninos para lucir la foto de tu perro en casa.",
    stock: 4,
    pedidos: 29,
    precio: 130,
    emoji: "🖼️"
  }),
  new Producto({
    id: 211,
    nombre: "Marco para Foto Temático de Raza",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "13×18 cm (5×7 in)",
    descripcion: "Marco más amplio con temática de raza canina, ideal como regalo especial.",
    stock: 3,
    pedidos: 24,
    precio: 165,
    emoji: "🖼️"
  }),

  // Cucharas dosificadoras de croquetas
  new Producto({
    id: 212,
    nombre: "Cuchara Dosificadora de Croquetas",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "1/2 Taza (~50–60 g)",
    descripcion: "Pala medidora práctica para servir porciones controladas de croquetas en cada comida.",
    stock: 6,
    pedidos: 27,
    precio: 65,
    emoji: "🥄"
  }),
  new Producto({
    id: 213,
    nombre: "Cuchara Dosificadora de Croquetas",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "1 Taza (~110–120 g)",
    descripcion: "Cuchara dosificadora de mayor capacidad para porciones diarias completas.",
    stock: 5,
    pedidos: 31,
    precio: 85,
    emoji: "🥄"
  }),

  // Portabolsas para paseo con gancho
  new Producto({
    id: 214,
    nombre: "Portabolsas para Paseo con Gancho",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Estándar (1 rollo)",
    descripcion: "Dispensador compacto con gancho para llevar bolsas higiénicas en la correa durante el paseo.",
    stock: 6,
    pedidos: 32,
    precio: 75,
    emoji: "🎒"
  }),
  new Producto({
    id: 215,
    nombre: "Portabolsas para Paseo con Gancho",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Doble (1 rollo + extra)",
    descripcion: "Portabolsas con espacio adicional para paseos largos o más de un perro.",
    stock: 4,
    pedidos: 21,
    precio: 95,
    emoji: "🎒"
  }),

  // Soporte / base para plato con silueta
  new Producto({
    id: 216,
    nombre: "Soporte / Base para Plato con Silueta",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Raza Chica / Mediana",
    descripcion: "Base elevada impresa en 3D con detalle canino para mejorar la comodidad al comer.",
    stock: 3,
    pedidos: 19,
    precio: 150,
    emoji: "🐾"
  }),
  new Producto({
    id: 217,
    nombre: "Soporte / Base para Plato con Silueta",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Raza Grande",
    descripcion: "Base reforzada de mayor tamaño con diseño canino para perros grandes.",
    stock: 2,
    pedidos: 16,
    precio: 195,
    emoji: "🐾"
  }),

  // Figura / busto decorativo de raza
  new Producto({
    id: 218,
    nombre: "Figura / Busto Decorativo de Raza",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Mini (7 cm)",
    descripcion: "Mini figura decorativa de raza canina para escritorio, repisa o colección.",
    stock: 6,
    pedidos: 23,
    precio: 70,
    emoji: "🐕"
  }),
  new Producto({
    id: 219,
    nombre: "Figura / Busto Decorativo de Raza",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Estándar (11 cm)",
    descripcion: "Figura decorativa de tamaño estándar con buen nivel de detalle.",
    stock: 4,
    pedidos: 26,
    precio: 110,
    emoji: "🐕"
  }),
  new Producto({
    id: 220,
    nombre: "Figura / Busto Decorativo de Raza",
    mascota: "Perro",
    categoria: "impresion-3d",
    tamano: "Colección (15 cm)",
    descripcion: "Pieza de colección de 15 cm para destacar el cariño por tu raza favorita.",
    stock: 3,
    pedidos: 18,
    precio: 155,
    emoji: "🐕"
  })
];
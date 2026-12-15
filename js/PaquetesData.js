import { inventario } from "./Inventario.js";
import { Paquete } from "./Paquete.js";

const buscar = (id) => inventario.find(p => p.id === id);

export const paquetesEspeciales = [
  new Paquete({
    id: 101,
    nombre: "Nuevo Integrante — Esencial",
    etiqueta: "Inicio en casa",
    mascota: "Perro",
    descripcion: "Combo práctico para recibir a tu mascota con todo lo que necesita a un precio especial. Se puede adaptar el tamaño al mismo precio",
    productosIncluidos: [
      buscar(14), // Platos Dog Chow Cachorros (55 piezas, $25)
      buscar(67),  // Cama doble rev mediana
      buscar(3), // Jabon de baño
      buscar(44)   // Collar mediano
    ].filter(Boolean),
    descuentoPorcentaje: 7,
    sobreRegalo: false,
    emoji: "🐶"
  }),

  new Paquete({
    id: 102,
    nombre: "Nuevo Integrante — Consentido Plus",
    etiqueta: "Combo Completo",
    mascota: "Perro",
    descripcion: "Paquete grande para recibirlo como se debe, con 10% de descuento y 1 sobre de regalo.",
    productosIncluidos: [
      buscar(14), // Platos Dog Chow Cachorros (55 piezas, $25)
      buscar(67),  // Cama doble rev mediana
      buscar(3), // Jabon de baño
      buscar(44), // Collar mediano
      buscar(28),  // Juguete
      buscar(75) // Correa gruesa tipo 2
    ].filter(Boolean),
    descuentoPorcentaje: 10,
    sobreRegalo: true,
    notaExtra: "Incluye 1 sobre de regalo de cortesía.",
    emoji: "👑"
  }),

  new Paquete({
    id: 103,
    nombre: "Niño Pulgoso",
    etiqueta: "Higiene y Protección",
    mascota: "Perro",
    descripcion: "Baño y protección antipulgas: jabón antipulgas en barra, collar antipulgas y spray de aplicación rápida con 7% de descuento.",
    productosIncluidos: [
      buscar(2),  // Jabón Antipulgas PPT Grisi 100g ($40)
      buscar(4),  // Collar 2 en 1 Hartz A-Pulgas 19g ($140)
      buscar(10)  // Spray Antipulgas Animal Planet 500ml ($80)
    ].filter(Boolean),
    descuentoPorcentaje: 7,
    sobreRegalo: false,
    emoji: "🧼"
  }),

  new Paquete({
    id: 104,
    nombre: "Desastroso",
    etiqueta: "Anti-Travesuras y Limpieza",
    mascota: "Perro",
    descripcion: "Un juguete intercambiable, más limpiador multiusos y un recogedor para heces, con 7% de descuento y 1 sobre de regalo.",
    productosIncluidos: [
      buscar(27), // Juguete Dispensador Premios ($160)
      buscar(61), // Limpiador de bolsa
      buscar(13)  // Spray Limp Multi Animal Planet 946ml ($150)
    ].filter(Boolean),
    descuentoPorcentaje: 7,
    sobreRegalo: true,
    notaExtra: "Incluye 1 sobre de regalo de cortesía.",
    emoji: "🌪️"
  }),

  new Paquete({
    id: 105,
    nombre: "Exlorador",
    etiqueta: "Paseo y Apapacho",
    mascota: "Perro",
    descripcion: "Lo ideal para llevarlos de paseo al parque, con 7% de descuento y 1 sobre de regalo.",
    productosIncluidos: [
      buscar(75), // Correa gruesa tipo 2
      buscar(61), // recogedor de heces
      buscar(44), // Collar
      buscar(1)   // Jabón antipulgas
    ].filter(Boolean),
    descuentoPorcentaje: 7,
    sobreRegalo: true,
    notaExtra: "Incluye 1 sobre de regalo de cortesía.",
    emoji: "💛"
  })
];

import { inventario } from "./Inventario.js";
import { Paquete } from "./Paquete.js";

const buscar = (id) => inventario.find(p => p.id === id);

export const paquetesEspeciales = [
  new Paquete({
    id: 101,
    nombre: "Nuevo Integrante — Esencial",
    etiqueta: "Inicio en casa",
    mascota: "Perro",
    descripcion: "Combo práctico para recibir a tu mascota con plato de alta existencia, collar, correa y jabón desodorante.",
    productosIncluidos: [
      buscar(15), // Platos Dog Chow Cachorros (55 piezas, $25)
      buscar(4),  // Collar 2 en 1 Hartz A-Pulgas 19g ($140)
      buscar(32), // Correa de Colores Gruesa ($150)
      buscar(3)   // Jabón Desodorante In Urus ($45)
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
    descripcion: "Paquete grande con plato de alta existencia, collar, correa, juguete dispensador y limpiador multiusos, con 10% de descuento y 1 sobre de regalo.",
    productosIncluidos: [
      buscar(15), // Platos Dog Chow Cachorros (55 piezas, $25)
      buscar(6),  // Collar 2 en 1 Hartz Raza Mediana ($140)
      buscar(32), // Correa de Colores Gruesa ($150)
      buscar(27), // Juguete Dispensador Premios ($160)
      buscar(14)  // Spray Limp Multi Animal Planet ($150)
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
      buscar(1),  // Jabón Antipulgas PPT Grisi 100g ($40)
      buscar(4),  // Collar 2 en 1 Hartz A-Pulgas 19g ($140)
      buscar(11)  // Spray Antipulgas Animal Planet 500ml ($80)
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
    descripcion: "Dos juguetes resistentes más limpiador multiusos, con 7% de descuento y 1 sobre de regalo.",
    productosIncluidos: [
      buscar(27), // Juguete Dispensador Premios ($160)
      buscar(31), // Juguete Hueso con Cuerdas ($170)
      buscar(14)  // Spray Limp Multi Animal Planet 946ml ($150)
    ].filter(Boolean),
    descuentoPorcentaje: 7,
    sobreRegalo: true,
    notaExtra: "Incluye 1 sobre de regalo de cortesía.",
    emoji: "🌪️"
  }),

  new Paquete({
    id: 105,
    nombre: "Consentido",
    etiqueta: "Paseo y Apapacho",
    mascota: "Perro",
    descripcion: "Correa gruesa, plato de alta existencia, juguete con aroma y jabón desodorante, con 7% de descuento y 1 sobre de regalo.",
    productosIncluidos: [
      buscar(32), // Correa de Colores Gruesa ($150)
      buscar(15), // Platos Dog Chow Cachorros (55 piezas, $25)
      buscar(29), // Juguete Bistec con Aroma ($140)
      buscar(3)   // Jabón Desodorante In Urus ($45)
    ].filter(Boolean),
    descuentoPorcentaje: 7,
    sobreRegalo: true,
    notaExtra: "Incluye 1 sobre de regalo de cortesía.",
    emoji: "💛"
  })
];
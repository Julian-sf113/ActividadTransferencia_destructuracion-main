// Ejercicio 3: Procesamiento de Compras
// Este ejercicio procesa una compra con datos de cliente y productos

import promptSync from "prompt-sync";
import { procesarCompra } from "../modulos/ejercicio3.js";

const prompt = promptSync({ sigint: true });

console.log("--- Ejercicio 3: Procesamiento de Compras ---\n");

// Solicitar datos del cliente
console.log("Ingrese los datos del cliente:");
const nombreCliente = prompt("Nombre: ");
const correoCliente = prompt("Correo: ");

// Crear objeto cliente
const cliente = {
  nombre: nombreCliente,
  correo: correoCliente,
};

// Solicitar datos de los productos
console.log("\nIngrese los datos de los productos:");
const nombreProducto1 = prompt("Nombre del producto 1: ");
const precioProducto1 = parseFloat(prompt("Precio del producto 1: "));
const nombreProducto2 = prompt("Nombre del producto 2: ");
const precioProducto2 = parseFloat(prompt("Precio del producto 2: "));

// Crear array de productos
const productos = [
  { nombre: nombreProducto1, precio: precioProducto1 },
  { nombre: nombreProducto2, precio: precioProducto2 },
];

console.log("\nProcesando compra...");

// Procesar la compra
const informe = procesarCompra(cliente, productos);

// Mostrar informe
console.log("\nInforme de compra:");
console.log(informe);

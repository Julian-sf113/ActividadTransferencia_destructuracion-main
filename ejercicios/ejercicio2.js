// Ejercicio 2: Fusion de Catalogos Digitales
// Este ejercicio fusiona dos catalogos de cursos y los ordena por precio

import promptSync from "prompt-sync";
import { fusionarCatalogos } from "../modulos/ejercicio2.js";

const prompt = promptSync({ sigint: true });

console.log("--- Ejercicio 2: Fusion de Catalogos ---\n");

// Solicitar datos del Catalogo A
console.log("Ingrese los datos del Catalogo A:");
const nombreA1 = prompt("Nombre del curso 1: ");
const precioA1 = parseFloat(prompt("Precio del curso 1: "));
const nombreA2 = prompt("Nombre del curso 2: ");
const precioA2 = parseFloat(prompt("Precio del curso 2: "));

// Solicitar datos del Catalogo B
console.log("\nIngrese los datos del Catalogo B:");
const nombreB1 = prompt("Nombre del curso 1: ");
const precioB1 = parseFloat(prompt("Precio del curso 1: "));

// Crear los catalogos con los datos ingresados
const catalogoA = [
  { id: 1, nombre: nombreA1, precio: precioA1 },
  { id: 2, nombre: nombreA2, precio: precioA2 },
];

const catalogoB = [{ id: 3, nombre: nombreB1, precio: precioB1 }];

console.log("\nProcesando...");

// Fusionar y ordenar los catalogos
const resultado = fusionarCatalogos(catalogoA, catalogoB);

// Mostrar resultado
console.log("\nCatalogo fusionado y ordenado:");
console.log(resultado);

// Ejercicio 1: Sistema de Registro Academico
// Este ejercicio solicita datos del usuario para crear un registro de estudiante

import promptSync from "prompt-sync";
import { crearEstudiante } from "../modulos/ejercicio1.js";

// Inicializar prompt para capturar entrada del usuario
const prompt = promptSync({ sigint: true });

console.log("--- Ejercicio 1: Sistema de Registro Academico ---\n");

// Solicitar nombre del estudiante
const nombre = prompt("Ingrese el nombre del estudiante: ");

// Solicitar notas separadas por comas
const notasInput = prompt(
  "Ingrese las notas separadas por comas (ej: 85,90,78): "
);

// Convertir el string de notas en un array de numeros
const notas = notasInput.split(",").map((nota) => parseFloat(nota.trim()));

console.log("\nProcesando...");

// Llamar a la funcion con spread operator para pasar las notas
const estudiante = crearEstudiante(nombre, ...notas);

// Mostrar resultado
console.log("\nResultado:");
console.log(estudiante);

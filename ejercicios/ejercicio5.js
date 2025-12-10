// Ejercicio 5: Motor de Configuracion Avanzada
// Este ejercicio fusiona multiples configuraciones en una sola

import promptSync from "prompt-sync";
import { configFinal } from "../modulos/ejercicio5.js";

const prompt = promptSync({ sigint: true });

console.log("--- Ejercicio 5: Configuracion Avanzada ---\n");

// Solicitar primera configuracion
console.log("Ingrese la configuracion base:");
const modo = prompt("Modo (ej: produccion): ");
const nivel1 = parseInt(prompt("Nivel: "));

// Solicitar segunda configuracion
console.log("\nIngrese la configuracion extra:");
const nivel2 = parseInt(prompt("Nivel: "));
const tema = prompt("Tema (ej: oscuro): ");

// Crear objetos de configuracion
const config1 = { modo: modo, nivel: nivel1 };
const config2 = { nivel: nivel2, tema: tema };

console.log("\nFusionando configuraciones...");

// Fusionar configuraciones usando rest parameters
const resultado = configFinal(config1, config2);

// Mostrar configuracion final
console.log("\nConfiguracion final:");
console.log(resultado);

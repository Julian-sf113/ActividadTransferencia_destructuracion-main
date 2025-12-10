// Ejercicio 4: Estadisticas Deportivas
// Este ejercicio calcula estadisticas de un equipo deportivo

import promptSync from "prompt-sync";
import { estadisticas } from "../modulos/ejercicio4.js";

const prompt = promptSync({ sigint: true });

console.log("--- Ejercicio 4: Estadisticas Deportivas ---\n");

console.log("Ingrese los datos de los jugadores:");

// Solicitar datos del primer jugador
const nombreJugador1 = prompt("Nombre del jugador 1: ");
const puntosJugador1 = parseInt(prompt("Puntos del jugador 1: "));
const asistenciasJugador1 = parseInt(prompt("Asistencias del jugador 1: "));

// Solicitar datos del segundo jugador
const nombreJugador2 = prompt("Nombre del jugador 2: ");
const puntosJugador2 = parseInt(prompt("Puntos del jugador 2: "));
const asistenciasJugador2 = parseInt(prompt("Asistencias del jugador 2: "));

// Crear array de jugadores con sus estadisticas
const jugadores = [
  {
    nombre: nombreJugador1,
    stats: { puntos: puntosJugador1, asistencias: asistenciasJugador1 },
  },
  {
    nombre: nombreJugador2,
    stats: { puntos: puntosJugador2, asistencias: asistenciasJugador2 },
  },
];

console.log("\nCalculando estadisticas...");

// Calcular estadisticas del equipo
const stats = estadisticas(jugadores);

// Mostrar estadisticas
console.log("\nEstadisticas del equipo:");
console.log(stats);

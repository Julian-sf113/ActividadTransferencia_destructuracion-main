// Funcion: estadisticas
// Calcula estadisticas de un equipo deportivo
// Retorna puntos del primer jugador, puntos totales y total de jugadores

export function estadisticas(jugadores) {
  try {
    // Validar que jugadores sea un arreglo con al menos un elemento
    if (!Array.isArray(jugadores) || jugadores.length === 0) {
      throw new Error("Debe proporcionar un arreglo de jugadores");
    }

    // Destructuracion: obtener el primer jugador
    const [primerJugador] = jugadores;

    // Acceder a los puntos del primer jugador
    const puntosPrimero = primerJugador.stats.puntos;

    // Calcular la suma total de puntos del equipo
    let puntosTotales = 0;
    for (let i = 0; i < jugadores.length; i++) {
      puntosTotales = puntosTotales + jugadores[i].stats.puntos;
    }

    // Retornar objeto con las estadisticas
    return {
      nombrePrimerJugador: primerJugador.nombre,
      puntosPrimerJugador: puntosPrimero,
      puntosTotalesEquipo: puntosTotales,
      totalJugadores: jugadores.length,
    };
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  }
}

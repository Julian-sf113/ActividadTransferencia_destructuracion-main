// Funcion: crearEstudiante
// Recibe un nombre y un numero variable de notas
// Retorna un objeto con el nombre, primera nota, promedio del resto y total de notas

export function crearEstudiante(nombre, ...notas) {
  try {
    // Validar que el nombre no este vacio
    if (!nombre) {
      throw new Error("El nombre es obligatorio");
    }

    // Validar que se hayan proporcionado notas
    if (notas.length === 0) {
      throw new Error("Debe proporcionar al menos una nota");
    }

    // Validar que todas las notas sean numeros
    for (let i = 0; i < notas.length; i++) {
      if (typeof notas[i] !== "number") {
        throw new Error("Todas las notas deben ser numeros");
      }
    }

    // Destructuracion: separar la primera nota del resto
    const [primeraNota, ...restoNotas] = notas;

    // Calcular el promedio del resto de notas
    let promedioResto = 0;
    if (restoNotas.length > 0) {
      let suma = 0;
      for (let i = 0; i < restoNotas.length; i++) {
        suma = suma + restoNotas[i];
      }
      promedioResto = suma / restoNotas.length;
    }

    // Retornar objeto con los resultados
    return {
      nombre: nombre,
      primeraNota: primeraNota,
      promedioResto: promedioResto,
      totalNotas: notas.length,
    };
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  }
}

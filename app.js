// Aplicacion Principal
// Menu interactivo para ejecutar los ejercicios de destructuracion

import promptSync from "prompt-sync";

// Inicializar prompt para capturar entrada del usuario
const prompt = promptSync({ sigint: true });

// Limpiar consola y mostrar mensaje de bienvenida
console.clear();
console.log("\nSistema de Ejercicios de Destructuracion\n");

// Bucle principal del menu
while (true) {
  // Mostrar opciones del menu
  console.log("\n=================================");
  console.log("EJERCICIOS DE DESTRUCTURACION");
  console.log("=================================\n");
  console.log("1 - Registro Academico");
  console.log("2 - Fusion de Catalogos");
  console.log("3 - Procesamiento de Compras");
  console.log("4 - Estadisticas Deportivas");
  console.log("5 - Configuracion Avanzada");
  console.log("0 - Salir\n");

  // Capturar opcion del usuario
  const opcion = prompt("Ingrese el numero del ejercicio: ");

  // Verificar si el usuario cancelo (Ctrl+C)
  if (opcion === null) {
    console.log("\nPrograma interrumpido.\n");
    break;
  }

  // Ejecutar el ejercicio seleccionado
  if (opcion === "1") {
    import("./ejercicios/ejercicio1.js");
  } else if (opcion === "2") {
    import("./ejercicios/ejercicio2.js");
  } else if (opcion === "3") {
    import("./ejercicios/ejercicio3.js");
  } else if (opcion === "4") {
    import("./ejercicios/ejercicio4.js");
  } else if (opcion === "5") {
    import("./ejercicios/ejercicio5.js");
  } else if (opcion === "0") {
    console.log("\nGracias por usar el sistema.\n");
    break;
  } else {
    console.log("\nOpcion invalida.\n");
  }

  // Pausar antes de volver al menu (excepto si eligio salir)
  if (opcion !== "0") {
    prompt("\nPresione ENTER para continuar...");
    console.clear();
  }
}

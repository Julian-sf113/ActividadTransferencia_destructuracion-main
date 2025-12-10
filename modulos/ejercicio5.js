// Funcion: configFinal
// Fusiona multiples configuraciones en una sola
// Retorna un objeto con todas las configuraciones fusionadas y una propiedad de validacion

export function configFinal(...configs) {
  try {
    // Validar que se haya proporcionado al menos una configuracion
    if (configs.length === 0) {
      throw new Error("Debe proporcionar al menos una configuracion");
    }

    // Validar que todos los parametros sean objetos
    for (let i = 0; i < configs.length; i++) {
      if (typeof configs[i] !== "object" || Array.isArray(configs[i])) {
        throw new Error("Todos los parametros deben ser objetos");
      }
    }

    // Crear objeto vacio para almacenar el resultado
    const resultado = {};

    // Fusionar todas las configuraciones
    // Las propiedades de configuraciones posteriores sobrescriben las anteriores
    for (let i = 0; i < configs.length; i++) {
      const config = configs[i];
      for (let clave in config) {
        resultado[clave] = config[clave];
      }
    }

    // Agregar propiedad de validacion exitosa
    resultado.validacion = true;
    return resultado;
  } catch (error) {
    console.error("Error:", error.message);
    // Retornar objeto con validacion false en caso de error
    return { validacion: false, error: error.message };
  }
}

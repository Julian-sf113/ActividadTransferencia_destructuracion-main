// Funcion: fusionarCatalogos
// Fusiona dos catalogos sin modificar los originales
// Retorna un nuevo catalogo ordenado por precio ascendente

export function fusionarCatalogos(a, b) {
  try {
    // Validar que el primer parametro sea un arreglo
    if (!Array.isArray(a)) {
      throw new Error("El primer parametro debe ser un arreglo");
    }

    // Validar que el segundo parametro sea un arreglo
    if (!Array.isArray(b)) {
      throw new Error("El segundo parametro debe ser un arreglo");
    }

    // Usar spread para fusionar los dos catalogos sin modificar los originales
    const catalogoFusionado = [...a, ...b];

    // Ordenar por precio de menor a mayor
    catalogoFusionado.sort(function (item1, item2) {
      return item1.precio - item2.precio;
    });

    return catalogoFusionado;
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  }
}

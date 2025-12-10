// Funcion: procesarCompra
// Procesa una compra con datos de cliente y productos
// Retorna un informe con el total de productos, precio total y primer producto

export function procesarCompra(cliente, productos) {
  try {
    // Validar que el cliente tenga nombre y correo
    if (!cliente || !cliente.nombre || !cliente.correo) {
      throw new Error("El cliente debe tener nombre y correo");
    }

    // Validar que productos sea un arreglo con al menos un elemento
    if (!Array.isArray(productos) || productos.length === 0) {
      throw new Error("Debe proporcionar productos validos");
    }

    // Usar spread para crear una copia del cliente sin modificar el original
    const nuevoCliente = { ...cliente };

    // Destructuracion: separar el primer producto del resto
    const [primerProducto, ...restoProductos] = productos;

    // Calcular el precio total de todos los productos
    let precioTotal = 0;
    for (let i = 0; i < productos.length; i++) {
      precioTotal = precioTotal + productos[i].precio;
    }

    // Retornar informe de compra
    return {
      cliente: nuevoCliente,
      totalProductos: productos.length,
      precioTotal: precioTotal,
      primerProducto: primerProducto.nombre,
    };
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  }
}

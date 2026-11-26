
// Consulta la API y normaliza cada producto recibido.
export async function obtenerProductosFakeStore() {
  const response = await fetch('https://fakestoreapi.com/products');

  if (!response.ok) {
    throw new Error(`Error al consultar FakeStoreAPI: ${response.status}`);
  }

  const productos = await response.json();

  if (!Array.isArray(productos)) {
    throw new Error('La respuesta de FakeStoreAPI no contiene una lista de productos.');
  }

  // Mantener la conversión aquí evita importar el utilitario que no existía.
  return productos.map((producto) => ({
    id: `fs-${producto.id}`,
    titulo: producto.title,
    precio: producto.price,
    imagen: producto.image,
    categoria: producto.category,
  }));
}

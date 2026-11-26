// Obtiene productos de FakeStoreAPI usando fetch.
import { normalizarProducto } from '../utils/producto';

export async function obtenerProductosFakeStore() {
  const response = await fetch('https://fakestoreapi.com/products');

  if (!response.ok) {
    throw new Error(`Error al consultar FakeStoreAPI: ${response.status}`);
  }

  const productos = await response.json();

  if (!Array.isArray(productos)) {
    throw new Error('La respuesta de FakeStoreAPI no contiene una lista de productos.');
  }

  return productos.map((producto) =>
    normalizarProducto(producto, 'fakestore')
  );
}

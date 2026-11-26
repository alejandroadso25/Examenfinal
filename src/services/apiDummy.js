// Cliente Axios para las peticiones a DummyJSON.
import axios from 'axios';
import { normalizarProducto } from '../utils/producto';

export const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

// Obtiene la lista de productos de DummyJSON.
export async function obtenerProductosDummy() {
  const { data } = await apiDummy.get('/products');

  if (!data || !Array.isArray(data.products)) {
    throw new Error('La respuesta de DummyJSON no contiene una lista de productos.');
  }

  return data.products.map((producto) =>
    normalizarProducto(producto, 'dummyjson')
  );
}

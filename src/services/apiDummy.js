// Configuración compartida de Axios para las peticiones a DummyJSON.
import axios from 'axios';

// Crea el cliente con la dirección base y un tiempo límite de 10 segundos.
export const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

// Obtiene y normaliza la lista de productos de DummyJSON.
export async function obtenerProductosDummy() {
  const { data } = await apiDummy.get('/products');

  if (!data || !Array.isArray(data.products)) {
    throw new Error('La respuesta de DummyJSON no contiene una lista de productos.');
  }

  // Mantener la conversión aquí evita importar el utilitario que no existía.
  return data.products.map((producto) => ({
    id: `dj-${producto.id}`,
    titulo: producto.title,
    precio: producto.price,
    imagen: producto.thumbnail,
    categoria: producto.category,
  }));
}
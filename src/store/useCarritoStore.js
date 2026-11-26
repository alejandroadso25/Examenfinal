// Estado global de la canasta y acciones para modificar sus productos.
import { create } from 'zustand';

export const useCarritoStore = create((set) => ({
  productos: [],

  // Agrega un producto o aumenta su cantidad si ya está en la canasta.
  agregarProducto: (producto) =>
    set((state) => {
      if (
        !producto ||
        producto.id == null ||
        typeof producto.titulo !== 'string' ||
        !Number.isFinite(producto.precio)
      ) {
        throw new Error('No se puede agregar un producto inválido a la canasta.');
      }

      const existe = state.productos.find((p) => p.id === producto.id);

      if (existe) {
        return {
          productos: state.productos.map((p) =>
            p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
          ),
        };
      }

      return {
        productos: [...state.productos, { ...producto, cantidad: 1 }],
      };
    }),

  // Aumenta en uno la cantidad del producto indicado.
  sumarCantidad: (id) =>
    set((state) => ({
      productos: state.productos.map((p) =>
        p.id === id ? { ...p, cantidad: p.cantidad + 1 } : p
      ),
    })),

  // Reduce la cantidad y elimina el producto cuando llega a cero.
  restarCantidad: (id) =>
    set((state) => ({
      productos: state.productos
        .map((p) => (p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p))
        .filter((p) => p.cantidad > 0),
    })),

  // Elimina un producto de la canasta.
  eliminarProducto: (id) =>
    set((state) => ({
      productos: state.productos.filter((p) => p.id !== id),
    })),

  // Vacía la canasta.
  vaciarCarrito: () => set({ productos: [] }),
}));

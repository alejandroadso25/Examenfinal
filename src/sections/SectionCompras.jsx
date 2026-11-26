import { NavLink, Outlet } from 'react-router-dom';

import banner from '../assets/banner-compras.svg';
import { useCarritoStore } from '../store/useCarritoStore';

function SectionCompras() {
  const cantidad = useCarritoStore((state) =>
    state.productos.reduce((total, producto) => total + producto.cantidad, 0)
  );

  return (
    <section className="seccion">
      <img
        src={banner}
        alt="Portada de mis compras con un carrito de mercado"
        className="seccion__banner"
      />

      {/* Navegación entre la canasta y el pedido. */}
      <div className="pestanas">
        <NavLink to="/canasta" end className="pestanas__item">
          Mi canasta ({cantidad})
        </NavLink>
        <NavLink to="/pedido" end className="pestanas__item">
          Mi pedido
        </NavLink>
      </div>

      {/* Aquí aparece el contenido de la opción seleccionada. */}
      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCompras;

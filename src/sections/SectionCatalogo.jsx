
import { NavLink, Outlet } from 'react-router-dom';

import banner from '../assets/banner-catalogo.svg';

function SectionCatalogo() {
  return (
    <section className="seccion">
      {/* Imagen de la sección */}
      <img
        src={banner}
        alt="Portada del catálogo con bolsas y cajas de compras"
        className="seccion__banner"
      />

      {/* Pestañas para elegir cómo se carga el catálogo. */}
      <div className="pestanas">
        <NavLink to="/vitrina" end className="pestanas__item">
          FakeStoreAPI (fetch)
        </NavLink>
        <NavLink to="/vitrina/axios" className="pestanas__item">
          DummyJSON (Axios)
        </NavLink>
      </div>

      {/* Aquí aparece el catálogo de la pestaña seleccionada. */}
      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCatalogo;

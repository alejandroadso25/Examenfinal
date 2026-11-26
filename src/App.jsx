// Configura el layout compartido y las rutas de la aplicación.
import { Route, Routes } from 'react-router-dom';
import Layout from './layouts/Layout';
import Inicio from './pages/Inicio';
import ProductosAxios from './pages/ProductosAxios';
import ProductosFetch from './pages/ProductosFetch';
import Carrito from './pages/Carrito';
import Resumen from './pages/Resumen';
import NoEncontrado from './pages/NoEncontrado';
import SectionCatalogo from './sections/SectionCatalogo';
import SectionCompras from './sections/SectionCompras';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="vitrina" element={<SectionCatalogo />}>
          {/* Antes eran mensajes fijos; estas páginas son las que consultan y muestran la API. */}
          <Route index element={<ProductosFetch />} />
          <Route path="axios" element={<ProductosAxios />} />
        </Route>
        <Route path="canasta" element={<SectionCompras />}>
          <Route index element={<Carrito />} />
        </Route>
        <Route path="pedido" element={<SectionCompras />}>
          <Route index element={<Resumen />} />
        </Route>
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}

export default App;

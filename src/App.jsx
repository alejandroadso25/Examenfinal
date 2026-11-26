// Configura el layout compartido y las rutas de la aplicación.
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './layouts/Layout';
import Inicio from './pages/Inicio';
import SectionCatalogo from './sections/SectionCatalogo';
import SectionCompras from './sections/SectionCompras';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="vitrina" element={<SectionCatalogo />}>
          <Route
            index
            element={<p className="seccion__mensaje">Catálogo cargado con FakeStoreAPI usando fetch.</p>}
          />
          <Route
            path="axios"
            element={<p className="seccion__mensaje">Catálogo cargado con DummyJSON usando Axios.</p>}
          />
        </Route>
        <Route path="canasta" element={<SectionCompras />}>
          <Route
            index
            element={<p className="seccion__mensaje">Aquí se mostrarán los productos de tu canasta.</p>}
          />
        </Route>
        <Route path="pedido" element={<SectionCompras />}>
          <Route
            index
            element={<p className="seccion__mensaje">Aquí se mostrará el resumen de tu pedido.</p>}
          />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;

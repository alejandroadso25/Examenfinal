// Configura el layout compartido y las rutas de la aplicación.
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './layouts/Layout';
import Inicio from './pages/Inicio';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="vitrina" element={<Inicio />} />
        <Route path="canasta" element={<Inicio />} />
        <Route path="pedido" element={<Inicio />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;

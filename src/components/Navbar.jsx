import { useLocation, useNavigate } from 'react-router-dom';

function Navbar() {
  // Permite cambiar de ruta y conocer la ruta actual.
  const navigate = useNavigate();
  const location = useLocation();

  // Opciones principales mostradas en la navegación.
  const opciones = [
    { nombre: 'Inicio', ruta: '/' },
    { nombre: 'Vitrina', ruta: '/vitrina' },
    { nombre: 'Mi canasta', ruta: '/canasta' },
    { nombre: 'Mi pedido', ruta: '/pedido' },
  ];

  return (
    <nav className="navbar" aria-label="Navegacion principal">
      {opciones.map((opcion) => (
        <button
          type="button"
          className={`navbar__boton ${
            location.pathname === opcion.ruta ||
            (opcion.ruta !== '/' &&
              location.pathname.startsWith(`${opcion.ruta}/`))
              ? 'navbar__boton--activo'
              : ''
          }`}
          key={opcion.ruta}
          onClick={() => navigate(opcion.ruta)}
        >
          {opcion.nombre}
        </button>
      ))}
    </nav>
  );
}

export default Navbar;
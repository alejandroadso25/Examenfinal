function Footer() {
  // Obtiene el año actual para mostrarlo en el pie de página.
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>Alejandro Pame</p>
      <p>Identificación: 3223898</p>
      <p>&copy; {year} MercaCauca</p>
    </footer>
  );
}

export default Footer;
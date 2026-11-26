import logo from '../assets/logo.svg';

function Header() {
  return (
    <header className="header">
      <a className="brand" href="/" aria-label="Ir al inicio de MercaCauca">
        <img className="brand__logo" src={logo} alt="Logo de MercaCauca" />
        <span className="brand__name">MercaCauca</span>
      </a>
    </header>
  );
}

export default Header;
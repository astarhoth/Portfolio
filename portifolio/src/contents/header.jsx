import { Link, NavLink } from "react-router-dom";
import "./header.css";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Vitória Brayner, início">
          <span className="brand-mark" aria-hidden="true">VB</span>
          <span className="brand-name">Vitória Brayner</span>
        </Link>

        <nav className="nav" aria-label="Navegação principal">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/projetos">Projetos</NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  );
}

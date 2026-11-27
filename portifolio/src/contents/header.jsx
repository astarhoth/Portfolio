import { useLocation } from "react-router-dom";
import "./header.css";

export default function Header() {
  const { pathname } = useLocation();
  const portfolio = pathname === "/";

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href={portfolio ? "#inicio" : "/#inicio"} className="brand" aria-label="Vitória Brayner, início">
          <span className="brand-mark" aria-hidden="true">✿</span>
          <span className="brand-name">Vitória Brayner</span>
        </a>

        <nav className="nav" aria-label="Navegação principal">
          <a href={portfolio ? "#inicio" : "/#inicio"}>Início</a>
          <a href={portfolio ? "#sobre" : "/#sobre"}>Sobre</a>
          <a href={portfolio ? "#projetos" : "/#projetos"}>Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  );
}

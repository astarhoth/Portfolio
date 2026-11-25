import { useEffect, useRef } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Header from "./contents/header.jsx";
import { github, linkedIn } from "./contents/links.js";
import Home from "./pages/home/home.jsx";
import Projetos from "./pages/projetos/projetos.jsx";
import Sobre from "./pages/sobre/sobre.jsx";
import "./App.css";

const pageTitles = {
  "/": "Desenvolvedora full stack",
  "/projetos": "Projetos",
  "/sobre": "Sobre mim",
};

export default function App() {
  const { pathname } = useLocation();
  const pagePath = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const title = Object.hasOwn(pageTitles, pagePath) ? pageTitles[pagePath] : "Página não encontrada";
    document.title = `${title} | Vitória Brayner`;

    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      window.scrollTo(0, 0);
      mainRef.current.focus({ preventScroll: true });
    }
  }, [pagePath, pathname]);

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" ref={mainRef} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route
            path="*"
            element={(
              <div className="container page-intro">
                <h1>Página não encontrada</h1>
                <Link className="button button-primary" to="/">Voltar ao início</Link>
              </div>
            )}
          />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner" id="contato" tabIndex={-1}>
          <div>
            <h2>Vamos conversar?</h2>
            <p>Encontre-me no LinkedIn e acompanhe meus projetos no GitHub.</p>
          </div>
          <div className="actions">
            <a className="button button-primary" href={linkedIn}>LinkedIn</a>
            <a className="button button-secondary" href={github}>GitHub</a>
          </div>
        </div>
      </footer>
    </>
  );
}

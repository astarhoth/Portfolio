import { useEffect } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import Header from "./contents/header.jsx";
import { contactEmail, github, linkedIn } from "./contents/links.js";
import Home from "./pages/home/home.jsx";
import Projetos from "./pages/projetos/projetos.jsx";
import Sobre from "./pages/sobre/sobre.jsx";
import "./App.css";

function Portfolio() {
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <Home />
      <Sobre />
      <Projetos />
    </>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/projetos" element={<Navigate replace to="/#projetos" />} />
          <Route path="/sobre" element={<Navigate replace to="/#sobre" />} />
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
            <a className="contact-email" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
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

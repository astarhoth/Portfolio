import { Link } from "react-router-dom";
import heroImage from "../../assets/hero-fibras.jpg";
import ProjectGrid from "../projetos/project-grid.jsx";
import "./home.css";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Desenvolvedora full stack</p>
            <h1 id="hero-title">Vitória <span>Brayner</span></h1>
            <p className="hero-description">
              Desenvolvo para a web, do front‑end ao back‑end. Aqui compartilho
              projetos que nasceram dos meus estudos em computação.
            </p>
            <div className="actions">
              <Link className="button button-primary" to="/projetos">Ver projetos</Link>
              <Link className="button button-secondary" to="/sobre">Sobre mim</Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit" />
            <img src={heroImage} alt="" width="1254" height="1254" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="container home-projects" aria-labelledby="work-title">
        <h2 id="work-title">Projetos em destaque</h2>
        <ProjectGrid />
      </section>
    </>
  );
}

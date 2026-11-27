import portrait from "../../assets/vitoria-brayner.jpg";
import PianoGarden from "./piano-garden.jsx";
import "./home.css";

export default function Home() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="hero-portrait">
            <img src={portrait} alt="Retrato de Vitória Brayner" width="288" height="288" />
            <span aria-hidden="true">✿</span>
          </div>
          <p className="eyebrow hero-role">Desenvolvedora full stack</p>
          <h1 id="hero-title">Vitória <span>Brayner</span></h1>
          <p className="hero-description">
            Desenvolvo para a web, do front‑end ao back‑end. Aqui compartilho
            projetos que nasceram dos meus estudos em computação.
          </p>
          <div className="actions">
            <a className="button button-primary" href="#projetos">Ver projetos</a>
            <a className="button button-secondary" href="#sobre">Sobre mim</a>
          </div>
        </div>
        <PianoGarden />
      </div>
    </section>
  );
}

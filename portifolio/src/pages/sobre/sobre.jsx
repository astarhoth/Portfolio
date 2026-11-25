import { Link } from "react-router-dom";
import "./sobre.css";

export default function Sobre() {
  return (
    <div className="container about-page">
      <div className="page-intro">
        <p className="eyebrow">Vitória Brayner</p>
        <h1>Sobre mim</h1>
        <p>
          Sou desenvolvedora full stack e minha formação em Ciência da Computação
          começou na Uninassau, em Recife.
        </p>
      </div>

      <div className="about-details">
        <section aria-labelledby="practice-title">
          <h2 id="practice-title">O que desenvolvo</h2>
          <p>
            Exploro tanto a interface que as pessoas usam quanto a lógica que faz
            uma aplicação funcionar. Neste portfólio, apresento uma loja virtual
            de produtos geek e um projeto de jogo.
          </p>
          <Link className="button button-secondary" to="/projetos">Conhecer meus projetos</Link>
        </section>

        <section aria-labelledby="tools-title">
          <h2 id="tools-title">Tecnologias</h2>
          <ul className="technology-list" role="list">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>Git</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

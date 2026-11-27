import "./sobre.css";

export default function Sobre() {
  return (
    <section className="portfolio-section about-section" id="sobre" aria-labelledby="sobre-title" tabIndex={-1}>
      <div className="container">
        <div className="section-intro">
          <h2 id="sobre-title"><span aria-hidden="true">✿</span> Sobre mim</h2>
          <p>
            Sou desenvolvedora full stack e minha formação em Ciência da Computação
            começou na Uninassau, em Recife.
          </p>
        </div>

        <div className="about-details">
          <section aria-labelledby="practice-title">
            <h3 id="practice-title">O que desenvolvo</h3>
            <p>
              Exploro tanto a interface que as pessoas usam quanto a lógica que faz
              uma aplicação funcionar. Neste portfólio, apresento uma loja virtual
              de produtos geek e um projeto de jogo.
            </p>
          </section>

          <section aria-labelledby="tools-title">
            <h3 id="tools-title">Tecnologias</h3>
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
    </section>
  );
}

import ProjectGrid from "./project-grid.jsx";

export default function Projetos() {
  return (
    <section className="container portfolio-section" id="projetos" aria-labelledby="work-title" tabIndex={-1}>
      <div className="section-intro">
        <h2 id="work-title"><span aria-hidden="true">✿</span> Projetos em destaque</h2>
        <p>Uma seleção de trabalhos que fiz para explorar desenvolvimento web e de jogos.</p>
      </div>
      <ProjectGrid />
    </section>
  );
}

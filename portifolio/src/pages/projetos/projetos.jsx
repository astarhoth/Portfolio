import ProjectGrid from "./project-grid.jsx";

export default function Projetos() {
  return (
    <div className="container projects-page">
      <div className="page-intro">
        <h1>Projetos</h1>
        <p>Uma seleção de trabalhos que fiz para explorar desenvolvimento web e de jogos.</p>
      </div>
      <ProjectGrid heading="h2" />
    </div>
  );
}

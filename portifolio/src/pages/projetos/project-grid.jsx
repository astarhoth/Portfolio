import { github } from "../../contents/links.js";
import pianoStill from "../../assets/piano-still.png";
import "./projetos.css";

const projects = [
  {
    slug: "estilo",
    name: "Estilo 404",
    category: "Desenvolvimento web",
    description: "Uma loja virtual de produtos geek, com uma vitrine de camisetas e acessórios.",
    repository: `${github}/Estilo-404`,
  },
  {
    slug: "piano",
    name: "My Sweet Piano Run",
    category: "Jogo",
    description: "Um projeto de jogo de corrida que marca minha exploração do desenvolvimento de jogos.",
    repository: `${github}/Jogo-My-Sweet-Piano`,
  },
];

export default function ProjectGrid() {
  return (
    <ul className="project-grid" role="list">
      {projects.map(({ slug, name, category, description, repository }) => (
        <li key={slug} className="project-card">
          <article>
            <div className={`project-cover project-cover--${slug}`} aria-hidden="true">
              {slug === "piano" && <img src={pianoStill} alt="" width="400" height="400" />}
              <span className="cover-name">{name}</span>
            </div>
            <div className="project-body">
              <p className="eyebrow">{category}</p>
              <h3 className="project-title">{name}</h3>
              <p className="project-description">{description}</p>
              <a className="project-link" href={repository} aria-label={`Ver código de ${name} no GitHub`}>
                Ver código no GitHub
              </a>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

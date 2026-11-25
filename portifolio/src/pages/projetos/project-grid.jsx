import { github } from "../../contents/links.js";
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

export default function ProjectGrid({ heading: Heading = "h3" }) {
  return (
    <ul className="project-grid" role="list">
      {projects.map(({ slug, name, category, description, repository }) => (
        <li key={slug} className="project-card">
          <article>
            <div className={`project-cover project-cover--${slug}`} aria-hidden="true">
              <span className="cover-name">{name}</span>
            </div>
            <div className="project-body">
              <p className="eyebrow">{category}</p>
              <Heading className="project-title">{name}</Heading>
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

import { ExternalLink, Github } from 'lucide-react'
import Icon from './Icon.jsx'

export default function ProjectCard({ project }) {
  return (
    <article className="card project-card">
      <div className="icon-badge">
        <Icon name={project.icon} size={26} />
      </div>
      <h4>{project.title}</h4>
      <div className="block">
        <span className="label">Conceito / Objetivo</span>
        <p>{project.goal}</p>
      </div>
      <div className="block">
        <span className="label">O que aprendi</span>
        <p>{project.learned}</p>
      </div>
      <div className="block">
        <span className="label">Tecnologias e ferramentas</span>
        <ul className="chips small">
          {project.tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="actions">
        <a className="btn btn-primary btn-sm" href={project.demo} target="_blank" rel="noreferrer">
          Ver projeto <ExternalLink size={16} />
        </a>
        <a className="btn btn-outline btn-sm" href={project.code} target="_blank" rel="noreferrer">
          Código <Github size={16} />
        </a>
      </div>
    </article>
  )
}

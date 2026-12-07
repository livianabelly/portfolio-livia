import { projects, pillars } from '../data.js'
import ProjectCard from './ProjectCard.jsx'
import Icon from './Icon.jsx'

export default function Projects() {
  return (
    <section id="projetos" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Projetos &amp; Atividades</span>
          <h2>Projetos práticos em React</h2>
          <p>Três projetos que mostram minha evolução técnica e meu raciocínio lógico.</p>
        </div>
        <div className="grid-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="section-head gallery-head">
          <h2>Pilares &amp; Competências Pessoais</h2>
          <p>Os pilares que sustentam minha formação e minha forma de trabalhar.</p>
        </div>
        <div className="grid-4">
          {pillars.map((pillar, index) => (
            <article className="card pillar" key={pillar.title}>
              <svg className="pillar-art" viewBox="0 0 200 70" aria-hidden="true" preserveAspectRatio="none">
                <rect width="200" height="70" fill="var(--accent-soft)" />
                <circle cx={40 + index * 30} cy="20" r="46" fill="var(--accent)" opacity="0.12" />
                <circle cx={170 - index * 20} cy="64" r="38" fill="var(--indigo)" opacity="0.14" />
              </svg>
              <div className="icon-badge floating">
                <Icon name={pillar.icon} size={24} />
              </div>
              <h4>{pillar.title}</h4>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

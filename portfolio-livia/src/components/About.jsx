import { Code2, Sparkles } from 'lucide-react'
import { technicalSkills, softSkills } from '../data.js'

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Sobre Mim</span>
          <h2>Formação, conhecimentos e competências</h2>
          <p>
            Uma base técnica construída no SENAI, somada a hábitos que fazem a diferença no dia a dia de
            qualquer equipe.
          </p>
        </div>
        <div className="two-col">
          <div className="panel">
            <div className="panel-title">
              <Code2 size={22} aria-hidden="true" />
              <h3>Formação &amp; Conhecimentos Técnicos</h3>
            </div>
            <ul className="chips">
              {technicalSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <div className="panel-title">
              <Sparkles size={22} aria-hidden="true" />
              <h3>Competências Pessoais &amp; Profissionais</h3>
            </div>
            <ul className="soft-list">
              {softSkills.map((skill) => (
                <li key={skill.title}>
                  <strong>{skill.title}</strong>
                  <span>{skill.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

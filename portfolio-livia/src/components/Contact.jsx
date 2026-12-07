import { useState } from 'react'
import { Github, Linkedin, Mail, Send, CheckCircle2 } from 'lucide-react'
import { links } from '../data.js'

const initialValues = { nome: '', email: '', assunto: '', mensagem: '' }

function validate(values) {
  const errors = {}
  if (values.nome.trim().length < 2) errors.nome = 'Informe seu nome.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Informe um e-mail válido.'
  if (values.assunto.trim().length < 3) errors.assunto = 'Informe o assunto.'
  if (values.mensagem.trim().length < 10) errors.mensagem = 'A mensagem deve ter pelo menos 10 caracteres.'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: undefined })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      setSent(true)
      setValues(initialValues)
    }
  }

  return (
    <section id="contato" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Contato</span>
          <h2>Vamos conversar?</h2>
          <p>Estou aberta a estágios, vagas iniciais, projetos acadêmicos e novos desafios.</p>
        </div>
        <div className="two-col contact-grid">
          <div className="panel">
            <h3>Redes e canais</h3>
            <div className="social-list">
              <a href={links.github} target="_blank" rel="noreferrer" className="social">
                <Github size={20} /> GitHub
              </a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" className="social">
                <Linkedin size={20} /> LinkedIn
              </a>
              <a href={'mailto:' + links.email} className="social">
                <Mail size={20} /> E-mail
              </a>
            </div>
          </div>
          <div className="panel">
            {sent ? (
              <div className="success" role="status">
                <CheckCircle2 size={40} aria-hidden="true" />
                <h3>Mensagem enviada com sucesso</h3>
                <p>Obrigada pelo contato. Responderei assim que possível.</p>
                <button className="btn btn-outline btn-sm" onClick={() => setSent(false)}>
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="nome">Nome</label>
                  <input id="nome" name="nome" value={values.nome} onChange={handleChange} />
                  {errors.nome && <span className="error">{errors.nome}</span>}
                </div>
                <div className="field">
                  <label htmlFor="email">E-mail</label>
                  <input id="email" name="email" type="email" value={values.email} onChange={handleChange} />
                  {errors.email && <span className="error">{errors.email}</span>}
                </div>
                <div className="field">
                  <label htmlFor="assunto">Assunto</label>
                  <input id="assunto" name="assunto" value={values.assunto} onChange={handleChange} />
                  {errors.assunto && <span className="error">{errors.assunto}</span>}
                </div>
                <div className="field">
                  <label htmlFor="mensagem">Mensagem</label>
                  <textarea id="mensagem" name="mensagem" rows="5" value={values.mensagem} onChange={handleChange} />
                  {errors.mensagem && <span className="error">{errors.mensagem}</span>}
                </div>
                <button type="submit" className="btn btn-primary">
                  Enviar mensagem <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

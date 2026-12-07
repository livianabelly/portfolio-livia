import { ArrowRight, Mail } from 'lucide-react'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <span className="eyebrow">Quem sou eu?</span>
          <h1>Livia Caveden</h1>
          <h2>Estudante de Desenvolvimento de Sistemas &amp; Desenvolvedora Front-end</h2>
          <p>
            Tenho 18 anos e curso Desenvolvimento de Sistemas no SENAI. Sou dedicada, organizada e aberta a
            aprender e evoluir profissionalmente, unindo raciocínio lógico, atenção aos detalhes e
            comunicação clara em cada projeto.
          </p>
          <div className="actions">
            <a href="#sobre" className="btn btn-primary">
              Conhecer minha trajetória <ArrowRight size={18} />
            </a>
            <a href="#contato" className="btn btn-outline">
              Entrar em contato <Mail size={18} />
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <svg viewBox="0 0 320 320" role="img">
            <circle cx="160" cy="160" r="140" fill="var(--accent-soft)" />
            <rect x="60" y="90" width="200" height="140" rx="14" fill="#ffffff" stroke="var(--accent)" strokeWidth="3" />
            <rect x="60" y="90" width="200" height="26" rx="14" fill="var(--accent)" />
            <circle cx="78" cy="103" r="4" fill="#ffffff" />
            <circle cx="92" cy="103" r="4" fill="#ffffff" />
            <circle cx="106" cy="103" r="4" fill="#ffffff" />
            <path d="M100 150 L84 168 L100 186" fill="none" stroke="var(--indigo)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M220 150 L236 168 L220 186" fill="none" stroke="var(--indigo)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M174 142 L146 196" fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />
            <rect x="110" y="244" width="100" height="10" rx="5" fill="var(--indigo)" opacity="0.25" />
          </svg>
        </div>
      </div>
    </section>
  )
}

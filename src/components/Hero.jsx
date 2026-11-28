const lines = ['Grupo W3: O', 'Ecossistema que', 'mais transforma', 'E‑commerces no Brasil']

export default function Hero() {
  return (
    <section id="top" className="w3-hero">
      <div className="w3-hero__disc" aria-hidden="true" />
      <div className="w3-wrap">
        <h1>
          {lines.map((l, i) => (
            <span key={l} className="w3-line"><span className={i === 3 ? 'w3-hero__o' : ''} style={{ '--i': i }}>{l}</span></span>
          ))}
        </h1>
        <div className="w3-hero__foot">
          <p className="w3-lead" style={{ color: 'var(--ink)' }}>Transformamos vidas através do e-commerce, combinando estratégia, execução e tecnologia dentro de um sistema integrado.</p>
          <ul className="w3-proof">
            <li>Sede física em Blumenau – SC.</li>
            <li>Equipe com mais de 30 profissionais.</li>
            <li>Operação nacional.</li>
          </ul>
          <a href="#mentoria-ames" className="w3-down" aria-label="Ver soluções">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v16M5 13l7 7 7-7" /></svg>
          </a>
        </div>
      </div>
    </section>
  )
}

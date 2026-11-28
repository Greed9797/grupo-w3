const departments = [
  {
    label: 'Comercial',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    )
  },
  {
    label: 'Entrega',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
      </svg>
    )
  },
  {
    label: 'Marketing',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M3 11l19-9-9 19-2-8-8-2z"/>
      </svg>
    )
  },
  {
    label: 'Operação estratégica',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
        <path d="M4.93 4.93a10 10 0 0 0 0 14.14"/>
      </svg>
    )
  },
  {
    label: 'Liderança',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    )
  },
]

const photos = ['/images/sede3.webp', '/images/sede1.webp', '/images/sede2.webp', '/images/sede4.webp']

export default function Sede() {
  return (
    <section className="w3-sec w3-dark">
      <div className="w3-wrap">
        <div className="w3-sede__top">
          <div>
            <h2 className="w3-h2">Nossa sede em Blumenau - SC</h2>
            <p className="w3-label" style={{ marginTop: 20 }}>nossa estrutura</p>
          </div>
          <div style={{ display: 'grid', gap: 20 }}>
            <p className="w3-lead">Com <strong style={{ color: 'var(--orange)' }}>mais de 30 colaboradores</strong>, nossa operação está baseada em Blumenau, um dos polos empresariais mais fortes do Sul do Brasil.</p>
            <p className="w3-lead">Acreditamos em estrutura física. Acreditamos em time presente. Acreditamos em cultura construída no ambiente. A sede da W3 concentra:</p>
            <ul className="w3-depts">{departments.map((d) => <li key={d.label}>{d.label}</li>)}</ul>
            <p className="w3-quote">Aqui, estratégia não é remota da realidade. Ela nasce da operação diária.</p>
          </div>
        </div>
        <div className="odm-gal">
          {photos.map((photo, i) => (
            <div key={i} className="odm-gal__slide">
              <img src={photo} alt={`Sede W3 ${i + 1}`} width="306" height="388" loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
        <div className="odm-gal__nav" />
      </div>
    </section>
  )
}

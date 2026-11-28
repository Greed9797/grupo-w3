/* Ícones refeitos: os antigos vazavam do viewBox (maleta com width 22 em 24),
   deixavam traço órfão (capelo) ou repetiam o mesmo desenho em seções
   diferentes. Todos com 2px de margem do viewBox e ponta arredondada. */
const iconProps = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: '#F55900',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const pillars = [
  {
    title: 'Gerar Previsibilidade',
    description: 'Dados e métricas que eliminam achismos e trazem clareza para o crescimento.',
    icon: (
      <svg {...iconProps}>
        <polyline points="3 16.5 9 10.5 13 14.5 21 6.5"/>
        <polyline points="15 6.5 21 6.5 21 12.5"/>
      </svg>
    )
  },
  {
    title: 'Gerar Margem',
    description: 'Otimização financeira para que cada venda contribua com lucro real.',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9"/>
        <line x1="8.5" y1="15.5" x2="15.5" y2="8.5"/>
        <circle cx="9" cy="9" r="1.4"/>
        <circle cx="15" cy="15" r="1.4"/>
      </svg>
    )
  },
  {
    title: 'Gerar Liberdade Estratégica',
    description: 'Autonomia para tomar decisões com base em estrutura sólida.',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9"/>
        <polygon points="15.6 8.4 13.4 13.4 8.4 15.6 10.6 10.6"/>
      </svg>
    )
  },
  {
    title: 'Estruturar Negócios Reais',
    description: 'Processos, times e sistemas que sustentam a operação a longo prazo.',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="8" width="18" height="12" rx="2"/>
        <path d="M8.5 8V6.2A2.2 2.2 0 0 1 10.7 4h2.6a2.2 2.2 0 0 1 2.2 2.2V8"/>
        <line x1="3" y1="13" x2="21" y2="13"/>
      </svg>
    )
  },
  {
    title: 'Profissionalizar Operações',
    description: 'Elevar o nível de gestão e execução do seu e-commerce.',
    icon: (
      <svg {...iconProps}>
        <path d="M12 4 3 8.8l9 4.8 9-4.8-9-4.8Z"/>
        <path d="M6.5 11.2V16c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-4.8"/>
      </svg>
    )
  },
]

export default function Proposito() {
  return (
    <section className="w3-sec">
      <div className="w3-wrap w3-prop">
        <div className="w3-prop__head">
          <h2 className="w3-h2">Transformar vidas através do e&#8209;commerce.</h2>
          <p className="w3-lead">Não apenas aumentar faturamento. Transformar significa:</p>
          <p className="w3-label" style={{ marginTop: 20 }}>nosso propósito</p>
        </div>
        <ul className="w3-pillars">
          {pillars.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.description}</p></li>)}
        </ul>
      </div>
    </section>
  )
}

const CheckIcon = () => (
  <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
    <polyline points="1,5 5,9 13,1" stroke="#F55900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
    <line x1="7" y1="17" x2="17" y2="7"/>
    <polyline points="7 7 17 7 17 17"/>
  </svg>
)

const BrainIcon = () => (
  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/>
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>
    <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>
    <path d="M17.6 6.5a3 3 0 0 0 .4-1.375"/>
    <path d="M6 6.5a3 3 0 0 1-.4-1.375"/>
    <path d="M3.48 10.9a4 4 0 0 1 .585-.4"/>
    <path d="M19.94 10.5a4 4 0 0 1 .585.4"/>
    <path d="M6 18a4 4 0 0 1-1.967-.516"/>
    <path d="M19.967 17.484A4 4 0 0 1 18 18"/>
  </svg>
)

const TrendingUpIcon = () => (
  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
    <polyline points="16 7 22 7 22 13"/>
  </svg>
)

const ShoppingBagIcon = () => (
  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
)

const DollarIcon = () => (
  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
)

const DashboardIcon = () => (
  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect width="7" height="9" x="3" y="3" rx="1"/>
    <rect width="7" height="5" x="14" y="3" rx="1"/>
    <rect width="7" height="9" x="14" y="12" rx="1"/>
    <rect width="7" height="5" x="3" y="16" rx="1"/>
  </svg>
)

const services = [
  {
    icon: <BrainIcon />,
    logo: '/images/logo-mentoria.svg',
    logoW: 234,
    logoH: 24,
    title: 'Mentoria AMES',
    description: 'Estruturação estratégica para donos de E-commerce que já faturam e querem escalar com margem, com o Método utilizado pra sair do zero ao 3º maior ecommerce de moda infantil do Brasil, focando em 3 pilares:',
    bullets: [
      { bold: 'Resultado:', rest: ' mais vendas' },
      { bold: 'Eficiência:', rest: ' mais lucro' },
      { bold: 'Continuidade:', rest: ' recompra e ainda mais lucro' },
    ],
    cta: 'Conhecer a Mentoria AMES',
  },
  {
    icon: <TrendingUpIcon />,
    logo: '/images/logo-trafego.svg',
    logoW: 180,
    logoH: 24,
    title: 'W3 Tráfego Pago',
    description: 'Gestão estratégica de mídia, que vai além de "apertar botões" e analisa sua venda ponta a ponta, com foco em:',
    bullets: [
      { rest: 'Custo de mídia controlado' },
      { rest: 'Escala sustentável' },
      { rest: 'Estrutura de funil' },
      { rest: 'ROAS consistente' },
      { rest: 'Otimizações de conversão' },
    ],
    cta: 'Conhecer a W3 Tráfego Pago',
  },
  {
    icon: <ShoppingBagIcon />,
    logo: '/images/logo-marketplace.svg',
    logoW: 203,
    logoH: 24,
    title: 'W3 Marketplace',
    description: 'Mesmo com produto e estratégia, pode faltar braço na sua operação, e foi com essa necessidade que estruturamos a W3 Gestão de Marketplaces. Nosso time de especialista estrutura anúncios e campanhas nos principais marketplaces do Brasil, incluindo:',
    bullets: [
      { rest: 'Mercado Livre' },
      { rest: 'Shopee' },
      { rest: 'Shein' },
      { rest: 'TEMU' },
    ],
    cta: 'Conhecer a W3 Marketplace',
  },
  {
    icon: <DollarIcon />,
    logo: '/images/logo-pagamentos.svg',
    logoW: 186,
    logoH: 24,
    title: 'W3 Pagamentos',
    description: 'Nascida de uma parceria estratégica com Appmax, a W3 pagamentos é a solução com maior performance de aprovação de pedidos para ecommerce do brasil. Na w3 pagamentos você garante:',
    bullets: [
      { rest: 'A mais alta taxa de aprovação do mercado' },
      { rest: 'Estrutura de checkout transparente otimizada' },
      { rest: 'Recuperação de carrinho com IA' },
    ],
    cta: 'Conhecer a W3 Pagamentos',
  },
  {
    icon: <DashboardIcon />,
    logo: '/images/logo-labs.webp',
    logoW: 113,
    logoH: 24,
    title: 'W3 Labs',
    description: 'Tecnologia própria com lançamento previsto para o primeiro trimestre de 2026. Toda a inteligência do ecossistema a um clique de distância.',
    bullets: [
      { rest: 'Dashboard de gestão' },
      { rest: 'CRM de influenciadoras' },
      { rest: 'Calculadora de margem' },
      { rest: 'IA integrada' },
      { rest: 'Implementação do método W3 pra escalar suas vendas' },
    ],
    cta: 'Conhecer o W3 Labs',
  },
]

const WA = 'https://api.whatsapp.com/send/?phone=5568992523482&text&type=phone_number&app_absent=0'

export default function Solucoes() {
  return (
    <section id="solucoes" className="w3-sec w3-alt">
      <div className="w3-wrap">
        <div className="w3-sol__head">
          <div>
            <h2 className="w3-h2">Soluções do Ecossistema W3</h2>
            <p className="w3-label" style={{ marginTop: 20 }}>Nossas Soluções</p>
          </div>
          <p className="w3-lead">Somos um modelo integrado por unidades estratégicas que garantem 100% do resultado do seu ecommerce</p>
        </div>
        <div>
          {services.map((s, i) => (
            <article key={s.title} className="w3-row" id={i === 0 ? 'mentoria-ames' : undefined}>
              <h3>{s.title}</h3>
              <div className="w3-row__body">
                <p>{s.description}</p>
                <ul className="w3-bul">
                  {s.bullets.map((b, j) => <li key={j}>{b.bold && <b>{b.bold}</b>}{b.rest}</li>)}
                </ul>
                <a className="w3-cta" href={WA} target="_blank" rel="noopener noreferrer">{s.cta} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

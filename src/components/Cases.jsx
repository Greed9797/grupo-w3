import { useState } from 'react'

const XIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <line x1="2" y1="2" x2="12" y2="12" stroke="#B42318" strokeWidth="2" strokeLinecap="round"/>
    <line x1="12" y1="2" x2="2" y2="12" stroke="#B42318" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

const CheckIcon = () => (
  <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
    <polyline points="1,5 5,9 13,1" stroke="#F55900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const PlayIcon = () => (
  <svg width="17" height="19" viewBox="0 0 17 19" fill="currentColor" aria-hidden="true">
    <path d="M16 7.77a2 2 0 0 1 0 3.46L3 18.9A2 2 0 0 1 0 17.17V1.83A2 2 0 0 1 3 .1z"/>
  </svg>
)

/* Depoimentos em vídeo. Os posters já trazem a legenda queimada no pixel, por
   isso nenhum figcaption por cima. O player só entra no clique (padrão facade):
   antes disso o card é uma imagem de 40 KB, não um iframe do YouTube. */
const depoimentos = [
  { id: 'TqbCf0wx0Bo', poster: '/images/depoimento-1.webp', alt: 'aumentou em 50% a conta do Mercado Livre' },
  { id: '3A67zFdPMjY', poster: '/images/depoimento-2.webp', alt: 'crescimento de 100% mês a mês' },
  { id: '6oZ7ZuU7ASs', poster: '/images/depoimento-3.webp', alt: 'aumentou a receita em mais de R$ 3 milhões' },
  { id: 'ChJJWCSxh3I', poster: '/images/depoimento-4.webp', alt: 'totalmente adaptável ao meu nicho' },
]

const shortUrl = (id) => `https://www.youtube.com/shorts/${id}`
// nocookie: nada é gravado no navegador de quem só passa pela seção.
// autoplay funciona com som porque quem dispara é o clique do usuário.
const embedUrl = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`

export default function Cases() {
  // Um player por vez: abrir outro devolve o anterior ao poster.
  const [tocando, setTocando] = useState(null)

  return (
    <section id="cases" className="w3-sec w3-alt">
      <div className="w3-wrap">
        <h2 className="w3-h2">Resultados Reais. Operação Interna.</h2>
        <p className="w3-label" style={{ marginTop: 20 }}>cases</p>

        <div className="w3-case">
          <img src="/images/amekids.webp" alt="Ame Kids" width="387" height="387" loading="lazy" decoding="async" />
          <div>
            <h3>Ame Kids</h3>
            <p className="w3-lead">A Ame Kids, cofundada por Leonardo Ames, é um dos maiores e-commerces de moda infantil do Brasil.</p>
            <ul className="w3-check">
              {['Múltiplos 7 dígitos anuais', 'Estrutura multi-canal', 'Operação validada na prática', 'Base real para o método AMES'].map((item) => (
                <li key={item}><CheckIcon /><span>{item}</span></li>
              ))}
            </ul>
            <p>O que ensinamos é aplicado diariamente na operação. Não é teoria. É validação real.</p>
          </div>
        </div>

        <h2 id="video-wall-title" className="odm-wall__heading">O que falam sobre nós</h2>
        <div className="odm-wall" aria-labelledby="video-wall-title">
          {depoimentos.map((item) => (
            <figure key={item.id} className="odm-wall__item">
              {tocando === item.id ? (
                <iframe
                  className="odm-wall__frame"
                  src={embedUrl(item.id)}
                  title={`Depoimento de cliente: ${item.alt}`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <>
                  <img src={item.poster} alt={`Depoimento de cliente: ${item.alt}`} loading="lazy" decoding="async" />
                  <span className="odm-wall__play" aria-hidden="true"><PlayIcon /></span>
                  {/* href real: sem JS o card leva ao Short; com JS abre o player aqui. */}
                  <a
                    className="odm-wall__link"
                    href={shortUrl(item.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Assistir depoimento: ${item.alt}`}
                    onClick={(e) => { e.preventDefault(); setTocando(item.id) }}
                  />
                </>
              )}
            </figure>
          ))}
        </div>
        <div className="odm-gal__nav odm-wall__nav" />

        <h2 className="w3-h2" style={{ marginTop: 'clamp(72px,10vw,140px)', fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}>Caso de Escala Estruturada</h2>
        <div className="w3-compare">
          <div>
            <h3>Cliente do segmento de E-commerce que já faturava, mas enfrentava:</h3>
            <ul>{['Margem comprimida', 'Dependência de tráfego', 'Falta de previsibilidade'].map((t) => <li key={t}><XIcon /><span>{t}</span></li>)}</ul>
          </div>
          <div>
            <h3>Após implementação do método e estruturação:</h3>
            <ul>{['Reorganização financeira', 'Estrutura multi-canal', 'Melhoria em ROAS', 'Escala com controle de margem'].map((t) => <li key={t}><CheckIcon /><span>{t}</span></li>)}</ul>
          </div>
        </div>
        <p className="w3-bigquote">O diferencial não foi “crescer rápido”. Foi crescer com estrutura.</p>
      </div>
    </section>
  )
}

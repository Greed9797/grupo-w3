import { useRef, useState } from 'react'
import SemQuebra from './SemQuebra'

const DEPOIMENTOS = [
  { id: 'TqbCf0wx0Bo', marca: 'BMA Acrílicos', foto: 'case-bma', logo: 'case-bma-logo', destaque: '+50%', frase: 'na conta do Mercado Livre' },
  { id: '3A67zFdPMjY', marca: 'Champion Dogs', foto: 'case-champion', destaque: '100%', frase: 'de crescimento mês a mês' },
  { id: '6oZ7ZuU7ASs', marca: 'The Gregs', foto: 'case-gregs', logo: 'case-gregs-logo', destaque: '+R$ 3 milhões', frase: 'de aumento na receita' },
  { id: 'ChJJWCSxh3I', marca: 'GM Rosa do Deserto', foto: 'case-gm', logo: 'case-gm-logo', destaque: 'Totalmente adaptável', frase: 'ao meu nicho' },
]
const CHEGOU = ['Margem comprimida', 'Dependência de tráfego', 'Falta de previsibilidade']
const SAIU = ['Reorganização financeira', 'Estrutura multi-canal', 'Melhoria em ROAS', 'Escala com controle de margem']
const AME_KIDS = ['Múltiplos 7 dígitos anuais', 'Estrutura multi-canal', 'Operação validada na prática']

// nocookie: nada é gravado no navegador de quem só passa pela seção.
const embedUrl = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`

function Depoimento({ id, marca, foto, logo, destaque, frase, assistir }) {
  return (
    <a
      href={`https://www.youtube.com/shorts/${id}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Assistir ao depoimento: ${marca}, ${destaque} ${frase}`}
      onClick={(e) => {
        // Ctrl/Cmd + clique continua abrindo o vídeo em outra aba.
        if (e.metaKey || e.ctrlKey || e.shiftKey) return
        e.preventDefault()
        assistir()
      }}
      className="group flex gap-4 rounded-[28px] bg-noite p-2.5 text-white lg:gap-8 lg:rounded-[36px] lg:p-3.5 lg:pr-8"
    >
      <img src={`/images/home/${foto}.webp`} alt="" width="640" height="800" loading="lazy" decoding="async" className="min-h-[200px] w-[clamp(96px,60vw-86px,148px)] shrink-0 self-stretch rounded-[20px] object-cover lg:h-[320px] lg:w-[41%] lg:rounded-3xl" />
      <span className="flex min-w-0 flex-col justify-between gap-3 py-2 lg:py-3.5">
        {logo
          ? <img src={`/images/home/${logo}.webp`} alt="" loading="lazy" decoding="async" className="h-11 w-auto self-start lg:h-16" />
          : <span className="flex min-h-11 items-center text-[19px] font-semibold leading-tight lg:min-h-16 lg:text-[26px]">{marca}</span>}
        <span className="flex flex-col gap-1.5 lg:gap-2">
          <strong className="titulo-m text-balance">{destaque}</strong>
          <span className="text-[15px] leading-normal text-claro-suave lg:text-[20px]">{frase}</span>
        </span>
        <span className="flex items-center gap-2.5 text-[17px] font-medium lg:gap-3.5">
          <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-laranja text-tinta transition-colors group-hover:bg-laranja-hover">
            <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true" className="ml-0.5"><path d="M13 6.6a1.6 1.6 0 0 1 0 2.8L2.4 15.6A1.6 1.6 0 0 1 0 14.2V1.8A1.6 1.6 0 0 1 2.4.4z" /></svg>
          </span>
          <span>Assistir<span className="max-lg:hidden"> ao vídeo</span></span>
        </span>
      </span>
    </a>
  )
}

function Coluna({ titulo, itens, destaque }) {
  return (
    <div className={destaque ? 'text-white' : 'text-claro-suave'}>
      <h4 className={`border-b pb-3 text-[20px] font-medium leading-snug ${destaque ? 'border-laranja' : 'border-linha-escuro'}`}>{titulo}</h4>
      <ul className="mt-3 flex flex-col gap-2.5 text-[17px] leading-normal">
        {itens.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  )
}

export default function Resultados() {
  const player = useRef(null)
  const [tocando, setTocando] = useState(null)

  const assistir = (depoimento) => {
    setTocando(depoimento)
    player.current.showModal()
  }

  return (
    <section id="cases" className="bg-claro py-[72px] text-tinta lg:pb-20 lg:pt-32">
      <div className="caixa">
        <div className="mb-8 flex flex-col gap-4 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2 className="titulo-g max-w-[680px]">Resultados reais. Operação interna.</h2>
          <p className="texto-g max-w-[420px] text-tinta-suave">O que falam sobre nós, em vídeo e com as palavras de quem é cliente.</p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:gap-4">
          {DEPOIMENTOS.map((d) => (
            <Depoimento key={d.id} {...d} assistir={() => assistir(d)} />
          ))}
        </div>

        <div className="mt-7 grid gap-3 md:grid-cols-2 lg:mt-14 lg:gap-4">
          <article className="flex flex-col rounded-[28px] bg-white p-3 pb-7 lg:rounded-[36px] lg:p-4 lg:pb-8">
            <div className="relative flex min-h-[260px] grow flex-wrap content-end items-end gap-2 overflow-hidden rounded-[20px] p-3 lg:min-h-[320px] lg:rounded-3xl lg:p-4">
              <img src="/images/home/amekids-fachada.webp" alt="Fachada da Ame Kids" width="1280" height="720" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
              {AME_KIDS.map((item) => (
                <span key={item} className="relative rounded-full bg-white px-3.5 py-1.5 text-[15px] font-medium leading-normal">{item}</span>
              ))}
            </div>
            <div className="px-3 pt-6 lg:px-4 lg:pt-7">
              <h3 className="titulo-p">Ame Kids</h3>
              <p className="texto mt-2.5 text-tinta-suave"><SemQuebra>Cofundada por Leonardo Ames, é um dos maiores e-commerces de moda infantil do Brasil. O que ensinamos é aplicado diariamente na operação.</SemQuebra></p>
            </div>
          </article>

          <article className="flex flex-col rounded-[28px] bg-white p-3 pb-7 lg:rounded-[36px] lg:p-4 lg:pb-8">
            <div className="grid grow content-start gap-8 rounded-[20px] bg-noite p-6 lg:min-h-[320px] lg:grid-cols-2 lg:rounded-3xl lg:p-8">
              <Coluna titulo="Chegou com" itens={CHEGOU} />
              <Coluna titulo="Saiu com" itens={SAIU} destaque />
            </div>
            <div className="px-3 pt-6 lg:px-4 lg:pt-7">
              <h3 className="titulo-p">Caso de escala estruturada</h3>
              <p className="texto mt-2.5 text-tinta-suave"><SemQuebra>Cliente de e-commerce que já faturava, antes e depois do método. O diferencial não foi “crescer rápido”. Foi crescer com estrutura.</SemQuebra></p>
            </div>
          </article>
        </div>
      </div>

      <dialog
        ref={player}
        aria-label="Depoimento em vídeo"
        className="m-auto overflow-visible bg-transparent backdrop:bg-noite/90"
        onClose={() => setTocando(null)}
        onClick={(e) => e.target === e.currentTarget && player.current.close()}
      >
        <button type="button" onClick={() => player.current.close()} className="mb-3 ml-auto flex min-h-11 items-center rounded-full bg-white px-5 text-[15px] font-semibold text-tinta">Fechar vídeo</button>
        {tocando && (
          <iframe
            src={embedUrl(tocando.id)}
            title={`Depoimento: ${tocando.marca}, ${tocando.destaque} ${tocando.frase}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="aspect-[9/16] w-[min(400px,calc(100vw-32px),calc((100dvh-120px)*9/16))] rounded-3xl bg-noite-alta"
          />
        )}
      </dialog>
    </section>
  )
}

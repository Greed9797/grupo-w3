import { useState } from 'react'
import { flushSync } from 'react-dom'
import Botao from './Botao'
import SemQuebra from './SemQuebra'
import { SOLUCOES } from '../dados'

const ladoALado = () => window.matchMedia('(min-width: 1280px)').matches

function Painel({ solucao, aberta, abrir }) {
  const { id, nome, area, titulo, texto, itens, acao, href, foto, logo } = solucao

  // Na sanfona, o painel de cima fecha e levaria o tocado para fora da tela.
  const abrirNoClique = (e) => {
    const painel = e.currentTarget.parentElement
    const topo = painel.getBoundingClientRect().top
    flushSync(abrir)
    if (ladoALado()) return
    window.scrollBy({ top: painel.getBoundingClientRect().top - topo, behavior: 'instant' })
    painel.scrollIntoView()
  }

  return (
    <li
      id={id}
      className="painel scroll-mt-[60px]"
      data-aberta={aberta || undefined}
      style={{ '--fechada': foto.fechada, '--aberta': foto.aberta }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse' && ladoALado()) abrir()
      }}
    >
      <img src={foto.src} alt="" loading="lazy" decoding="async" className="painel__foto" />

      <button type="button" className="painel__abrir" aria-expanded={aberta} aria-disabled={aberta} aria-controls={`${id}-conteudo`} onClick={abrirNoClique}>
        <span className="flex min-w-0 flex-col gap-2 xl:gap-3">
          <img src={logo.claro} alt={nome} width={logo.w} height={logo.h} className="h-[18px] w-auto max-w-full object-contain object-left xl:h-auto xl:max-h-6 xl:w-[136px]" />
          <span className="text-[15px] leading-normal xl:text-[17px]">{area}</span>
        </span>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-tinta">
          <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M7 1.5v11M1.5 7h11" /></svg>
        </span>
      </button>

      <div id={`${id}-conteudo`} className="painel__conteudo" inert={!aberta}>
        <div className="min-h-0 overflow-hidden xl:h-full">
          <div className="flex flex-col p-6 md:max-xl:w-[56%] md:max-xl:gap-10 xl:h-full xl:justify-between xl:p-8">
            <img src={logo.claro} alt="" width={logo.w} height={logo.h} className="h-[22px] w-auto self-start" />
            <div className="flex flex-col items-start gap-3.5 pt-[194px] md:max-xl:pt-0 xl:gap-4 xl:pt-0">
              <h3 className="titulo-p text-balance"><SemQuebra>{titulo}</SemQuebra></h3>
              <p className="texto text-claro-suave"><SemQuebra>{texto}</SemQuebra></p>
              <ul className="flex flex-wrap gap-2">
                {itens.map((item) => (
                  <li key={item} className="rounded-full border border-claro-suave px-3.5 py-1.5 text-[15px] leading-normal">{item}</li>
                ))}
              </ul>
              <Botao href={href} variante="claro" className="mt-2 max-md:w-full">{acao}</Botao>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function Solucoes() {
  const [aberta, setAberta] = useState(SOLUCOES[0].id)

  return (
    <section id="solucoes" className="scroll-mt-12 bg-claro pb-[72px] text-tinta lg:scroll-mt-24 lg:pb-[120px]">
      <div className="caixa">
        <div className="mb-8 flex flex-col gap-4 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="titulo-g">Soluções do Ecossistema W3</h2>
          <p className="texto-g max-w-[420px] text-tinta-suave">
            <SemQuebra>Cada solução cuida de uma parte do seu e-commerce. </SemQuebra>
            <span className="so-mouse">Passe o mouse para abrir.</span>
            <span className="so-toque">Toque para abrir.</span>
          </p>
        </div>
        <div className="paineis">
          <ul className="flex flex-col gap-3 xl:flex-row xl:gap-4">
            {SOLUCOES.map((s) => (
              <Painel key={s.id} solucao={s} aberta={aberta === s.id} abrir={() => setAberta(s.id)} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

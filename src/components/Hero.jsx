import Botao from './Botao'
import SemQuebra from './SemQuebra'
import { WHATSAPP } from '../dados'

const FATOS = [
  ['+30', 'profissionais na equipe'],
  ['5', 'soluções integradas'],
  ['2024', 'ano de fundação do grupo'],
  ['Blumenau – SC', 'sede física, operação nacional'],
]

export default function Hero() {
  return (
    <section className="relative flex flex-col overflow-hidden bg-noite lg:min-h-[clamp(720px,100svh,960px)] lg:justify-end">
      <div className="absolute inset-x-0 top-16 mx-auto max-w-[1920px] lg:top-14">
        <img
          src="/images/home/hero-socios.webp"
          srcSet="/images/home/hero-socios-960.webp 960w, /images/home/hero-socios.webp 1600w"
          sizes="(max-width: 1023px) 145vw, 100vw"
          alt="Gustavo Hofmann, Leonardo Ames e Gabriel Goedert, do Grupo W3"
          width="1600"
          height="901"
          fetchPriority="high"
          className="aspect-[390/314] w-full object-cover min-[1920px]:[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] lg:aspect-[1600/901]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(11_8_7/.9),rgb(11_8_7/0)_14%_55%,rgb(11_8_7/.95)_92%,#0B0807)] lg:hidden" />
      </div>
      <div className="absolute inset-x-0 top-0 hidden h-[230px] bg-[linear-gradient(#0B0807,rgb(11_8_7/.96)_25%,transparent)] lg:block" />
      <div className="absolute inset-x-0 bottom-0 hidden h-[640px] bg-[linear-gradient(transparent,rgb(11_8_7/.72)_30%,rgb(11_8_7/.95)_50%,#0B0807_75%)] lg:block" />

      <div className="caixa relative flex flex-col gap-5 pb-10 pt-[calc(64px+63.6vw)] lg:gap-8 lg:pb-12 lg:pt-[260px]">
        <h1 className="titulo-xg">
          Grupo W3: O Ecossistema que mais <br className="hidden lg:inline" />
          transforma <SemQuebra>E-commerces</SemQuebra> no Brasil
        </h1>

        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <p className="texto-g max-w-[664px] text-claro-suave">
            <SemQuebra>Transformamos vidas através do e-commerce, combinando estratégia, execução e tecnologia dentro de um sistema integrado.</SemQuebra>
          </p>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:gap-4">
            <Botao href={WHATSAPP}>Quero conhecer o Grupo W3</Botao>
            <Botao href="#solucoes" variante="contorno">Ver as soluções</Botao>
          </div>
        </div>

        <dl className="mt-3 lg:mt-0 lg:grid lg:grid-cols-4">
          {FATOS.map(([valor, rotulo], i) => (
            <div
              key={valor}
              className={`relative grid grid-cols-[200px_1fr] items-center gap-3 border-t border-linha-escuro py-4 lg:flex lg:flex-col-reverse lg:items-start lg:justify-end lg:gap-1 lg:border-0 lg:py-0 ${i ? 'lg:pl-8 lg:before:absolute lg:before:inset-y-0 lg:before:left-0 lg:before:w-px lg:before:bg-[linear-gradient(transparent,#F55900,transparent)]' : ''}`}
            >
              <dt className="order-2 text-[15px] leading-normal text-claro-suave lg:order-none lg:text-[17px]">{rotulo}</dt>
              <dd className="titulo-p whitespace-nowrap xl:text-[40px] xl:leading-[1.1] xl:tracking-[-0.025em]">{valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

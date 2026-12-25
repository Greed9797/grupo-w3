import Botao from './Botao'
import { WHATSAPP } from '../dados'

const ANEIS = ['size-[232px] lg:size-[466px]', 'size-[184px] lg:size-[672px]', 'max-lg:hidden lg:size-[880px]']
const centro = 'absolute right-[108px] top-[108px] -translate-y-1/2 translate-x-1/2 rounded-full lg:right-[180px] lg:top-[230px] xl:right-[220px]'

export default function Contato() {
  return (
    <section id="contato" className="bg-noite pb-14 lg:pb-10 lg:pt-10">
      <div className="caixa">
        <div className="relative overflow-hidden rounded-[32px] bg-laranja px-6 pb-8 pt-[232px] text-tinta lg:rounded-[48px] lg:px-[72px] lg:py-[88px]">
          {ANEIS.map((tamanho) => <span key={tamanho} className={`${centro} ${tamanho} border-[1.5px] border-tinta/30`} />)}
          <span className={`${centro} grid size-[136px] place-items-center bg-noite lg:size-[260px]`}>
            <img src="/images/logo-grupow3.svg" alt="" width="200" height="60" loading="lazy" className="w-[72%]" />
          </span>
          <div className="relative">
            <h2 className="titulo-g max-w-[660px] lg:max-xl:max-w-[500px]">O Ecossistema W3 representa estrutura.</h2>
            <p className="texto-g mt-3 max-w-[520px] lg:max-xl:max-w-[440px]">Conte como está a sua operação e veja por onde começar.</p>
            <Botao href={WHATSAPP} variante="escuro" className="mt-7 max-sm:w-full lg:mt-10">Quero conhecer o Grupo W3</Botao>
          </div>
        </div>
      </div>
    </section>
  )
}

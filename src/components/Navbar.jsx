import { useEffect, useRef, useState } from 'react'
import Botao from './Botao'
import { NAVEGACAO, WHATSAPP } from '../dados'

const Logo = () => <img src="/images/logo-grupow3.svg" alt="Grupo W3" width="176" height="53" className="h-[41px] w-auto lg:h-[53px]" />

const botaoRedondo = 'grid size-12 place-items-center rounded-full bg-noite-alta text-white'

function Icone({ d }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export default function Navbar() {
  const menu = useRef(null)
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  const fechar = () => menu.current.close()

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${rolou ? 'bg-noite' : ''}`}>
      <div className={`caixa flex items-center justify-between py-3.5 transition-[padding] duration-300 ${rolou ? 'lg:py-3' : 'lg:py-6'}`}>
        <a href="/" aria-label="Grupo W3, página inicial"><Logo /></a>

        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {NAVEGACAO.map(({ rotulo, href }) => (
            <a key={href} href={href} className="py-2 text-[17px] text-white transition-colors hover:text-laranja-hover">{rotulo}</a>
          ))}
        </nav>
        <Botao href={WHATSAPP} variante="contorno" className="!hidden lg:!inline-flex">Falar no WhatsApp</Botao>

        <button type="button" className={`${botaoRedondo} lg:hidden`} aria-label="Abrir menu" onClick={() => menu.current.showModal()}>
          <Icone d="M3 7h14M3 13h14" />
        </button>
      </div>

      <dialog ref={menu} aria-label="Menu" className="menu">
        <div className="absolute inset-0 overflow-hidden">
          <span className="menu__anel size-[840px]" />
          <span className="menu__anel size-[580px]" />
        </div>
        <div className="relative flex min-h-full flex-col px-4 pb-8">
          <div className="flex items-center justify-between py-3.5">
            <Logo />
            <button type="button" className={botaoRedondo} aria-label="Fechar menu" onClick={fechar}>
              <Icone d="M5 5l10 10M15 5L5 15" />
            </button>
          </div>
          <nav aria-label="Menu" className="my-10 flex flex-col gap-2">
            {NAVEGACAO.map(({ rotulo, href }) => (
              <a key={href} href={href} onClick={fechar} className="titulo-g py-2.5">{rotulo}</a>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3">
            <Botao href="#contato" onClick={fechar}>Quero conhecer o Grupo W3</Botao>
            <Botao href={WHATSAPP} variante="contorno">Falar no WhatsApp</Botao>
          </div>
        </div>
      </dialog>
    </header>
  )
}

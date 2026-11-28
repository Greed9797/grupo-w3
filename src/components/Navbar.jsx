import { useState } from 'react'

const WA = 'https://api.whatsapp.com/send/?phone=5568992523482&text&type=phone_number&app_absent=0'
const links = [['#quem-somos', 'Quem Somos'], ['#solucoes', 'Soluções'], ['#cases', 'Cases'], ['#diferenciais', 'Diferenciais']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="w3-nav">
      <div className="w3-wrap w3-nav__in">
        <a href="#top" aria-label="Grupo W3"><img src="/images/logo-grupow3-ink.svg" alt="Grupo W3" width="100" height="30" decoding="async" style={{ height: '30px', width: 'auto' }} /></a>
        <nav className="w3-nav__links" aria-label="Principal">
          {links.map(([h, t]) => <a key={h} href={h} className="w3-nav__link">{t}</a>)}
        </nav>
        <a href={WA} className="w3-nav__cta">fale conosco</a>
        <button className="w3-burger" onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="16" x2="21" y2="16"/></>}
          </svg>
        </button>
      </div>
      {open && (
        <div className="w3-mnav">
          {links.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
          <a href={WA} onClick={() => setOpen(false)}>fale conosco</a>
        </div>
      )}
    </header>
  )
}

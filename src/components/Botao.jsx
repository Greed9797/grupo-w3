const VARIANTES = {
  laranja: ['bg-laranja text-tinta hover:bg-laranja-hover', 'bg-noite text-white'],
  claro: ['bg-white text-tinta hover:bg-claro', 'bg-laranja text-tinta'],
  escuro: ['bg-noite text-white hover:bg-noite-alta', 'bg-laranja text-tinta'],
  contorno: ['text-white ring-[1.5px] ring-inset ring-claro-suave hover:bg-noite-alta hover:ring-white', 'bg-noite-alta text-white'],
}

export default function Botao({ href, variante = 'laranja', className = '', children, ...props }) {
  const [fundo, circulo] = VARIANTES[variante]
  const externo = href.startsWith('http')

  return (
    <a
      href={href}
      {...props}
      {...(externo && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`group inline-flex min-h-[60px] items-center justify-between gap-2 rounded-full py-2 pl-5 pr-2 text-[clamp(14px,4.1vw,17px)] font-semibold sm:gap-5 sm:pl-7 leading-tight transition-colors ${fundo} ${className}`}
    >
      {children}
      <span className={`grid size-11 shrink-0 place-items-center rounded-full ${circulo}`}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
          <path d="M2.5 11.5l9-9M4.5 2.5h7v7" />
        </svg>
      </span>
    </a>
  )
}

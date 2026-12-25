import { NAVEGACAO, SOLUCOES, WHATSAPP } from '../dados'

const COLUNAS = [
  { titulo: 'Soluções', links: SOLUCOES.map(({ nome, href }) => ({ rotulo: nome, href })) },
  { titulo: 'O grupo', links: NAVEGACAO.slice(1) },
  { titulo: 'Contato', links: [{ rotulo: 'Falar no WhatsApp', href: WHATSAPP }, { rotulo: 'Consultoria de marketplace', href: '/marketplace' }] },
]

export default function Footer() {
  return (
    <footer className="bg-noite pb-10 pt-6 lg:pb-12 lg:pt-10">
      <div className="caixa">
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
          <div className="max-lg:col-span-2">
            <img src="/images/logo-grupow3.svg" alt="Grupo W3" width="176" height="53" loading="lazy" className="h-[45px] w-auto lg:h-[53px]" />
            <p className="texto mt-4 max-w-[300px] text-claro-suave">Sede física em Blumenau – SC. Operação nacional.</p>
          </div>
          {COLUNAS.map(({ titulo, links }) => (
            <nav key={titulo} aria-label={titulo} className="last:max-lg:col-span-2">
              <h2 className="text-[17px] font-medium leading-snug">{titulo}</h2>
              <ul className="mt-1.5">
                {links.map(({ rotulo, href }) => (
                  <li key={rotulo}>
                    <a
                      href={href}
                      {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                      className="inline-block py-2.5 text-[17px] leading-snug text-claro-suave transition-colors hover:text-white lg:py-1.5"
                    >
                      {rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-9 flex flex-col gap-2.5 border-t border-linha-escuro pt-6 text-[15px] leading-normal text-claro-suave lg:mt-14 lg:flex-row-reverse lg:justify-between">
          <a href="/politica-de-privacidade/" className="self-start py-1 transition-colors hover:text-white">Política de Privacidade</a>
          <p className="py-1">© 2026 Grupo W3. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

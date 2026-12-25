import SemQuebra from './SemQuebra'

// x: ponto do arco vertical (celular); y: ponto do arco horizontal (desktop).
// curva: x de controle do trecho que liga este ponto ao próximo.
const PONTOS = [
  { titulo: 'Gerar previsibilidade', texto: 'Dados e métricas que eliminam achismos e trazem clareza para o crescimento.', x: 39, y: 97, curva: 22.5 },
  { titulo: 'Gerar margem', texto: 'Otimização financeira para que cada venda contribua com lucro real.', x: 15, y: 24, curva: 9 },
  { titulo: 'Gerar liberdade estratégica', texto: 'Autonomia para tomar decisões com base em estrutura sólida.', x: 9, y: 0, curva: 9 },
  { titulo: 'Estruturar negócios reais', texto: 'Processos, times e sistemas que sustentam a operação a longo prazo.', x: 15, y: 24, curva: 22.5 },
  { titulo: 'Profissionalizar operações', texto: 'Elevar o nível de gestão e execução do seu e-commerce.', x: 39, y: 97 },
]

export default function Proposito() {
  return (
    <section id="proposito" className="bg-noite py-[72px] lg:pb-20 lg:pt-32">
      <div className="caixa">
        <h2 className="titulo-g max-w-[820px] xl:mx-auto xl:text-center"><SemQuebra>Transformar vidas através do e-commerce</SemQuebra></h2>

        <div className="relative mt-10 xl:mt-[72px]">
          <svg viewBox="0 0 1024 97" preserveAspectRatio="none" fill="none" stroke="#C4BCB7" strokeWidth="1.5" aria-hidden="true" className="absolute left-[10%] top-[9px] hidden h-[97px] w-4/5 overflow-visible xl:block">
            <path d="M0 97Q512-97 1024 97" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="relative xl:grid xl:grid-cols-5">
            {PONTOS.map(({ titulo, texto, x, y, curva }, i) => (
              <li key={titulo} style={{ '--x': `${x}px`, '--y': `${y}px` }} className="relative pb-8 pl-[72px] last:pb-0 xl:px-4 xl:pb-0 xl:pt-[calc(var(--y)+43px)] xl:text-center">
                {curva && (
                  <svg viewBox="0 0 40 100" preserveAspectRatio="none" fill="none" stroke="#C4BCB7" strokeWidth="1.5" aria-hidden="true" className="absolute left-0 top-3.5 h-full w-10 xl:hidden">
                    <path d={`M${x} 0Q${curva} 50 ${PONTOS[i + 1].x} 100`} vectorEffect="non-scaling-stroke" />
                  </svg>
                )}
                <span className="absolute left-[var(--x)] top-3.5 z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-laranja xl:left-1/2 xl:top-[calc(var(--y)+9px)] xl:size-[18px]" />
                <h3 className="titulo-pp text-balance">{titulo}</h3>
                <p className="texto mt-1.5 text-claro-suave"><SemQuebra>{texto}</SemQuebra></p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

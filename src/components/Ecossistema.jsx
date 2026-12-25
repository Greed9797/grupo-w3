import Botao from './Botao'
import SemQuebra from './SemQuebra'
import { SOLUCOES, WHATSAPP } from '../dados'

// Distância até o centro do diagrama, na ordem de SOLUCOES: [celular x, y, desktop x, y].
const POSICOES = [
  [0, -165, 0, -286],
  [105, -90, 272, -88],
  [91, 135, 168, 231],
  [-91, 135, -168, 231],
  [-105, -90, -272, -88],
]
const PONTOS = [[115, -159], [186, 61], [0, 196], [-186, 61], [-115, -159]]

export default function Ecossistema() {
  return (
    <section id="diferenciais" className="bg-claro py-[72px] text-tinta lg:py-[120px]">
      <div className="caixa grid items-center gap-9 lg:grid-cols-[minmax(0,520fr)_minmax(0,720fr)] lg:gap-10">
        <div>
          <h2 className="titulo-g">Não somos dependentes de uma única solução. Somos um sistema integrado.</h2>
          <p className="texto-g mt-4 max-w-[480px] text-tinta-suave lg:mt-6">
            <SemQuebra>O Ecossistema W3 é um grupo empresarial especializado em aceleração e estruturação de e-commerces. Cinco soluções, um time interno e a mesma cultura de métricas.</SemQuebra>
          </p>
          <Botao href={WHATSAPP} variante="escuro" className="mt-8 max-lg:hidden">Quero conhecer o Grupo W3</Botao>
        </div>

        <div className="diagrama">
          <ul className="diagrama__area" aria-label="Empresas do Grupo W3">
            <li aria-hidden="true" className="border-[1.5px] border-linha-claro bg-white [--w:330] lg:[--w:572]" />
            <li aria-hidden="true" className="border-[1.5px] border-linha-claro bg-claro [--w:208] lg:[--w:392]" />
            <li aria-hidden="true" className="bg-noite [--w:124] lg:[--w:236]">
              <img src="/images/logo-grupow3.svg" alt="" width="200" height="60" className="w-[68%]" />
            </li>
            {PONTOS.map(([x, y]) => (
              <li key={`${x}${y}`} aria-hidden="true" className="diagrama__ponto bg-laranja" style={{ '--w': 14, '--x': x, '--y': y }} />
            ))}
            {SOLUCOES.map(({ id, nome, logo }, i) => {
              const [mx, my, dx, dy] = POSICOES[i]
              return (
                <li
                  key={id}
                  className="diagrama__empresa [--x:var(--mx)] [--y:var(--my)] lg:[--x:var(--dx)] lg:[--y:var(--dy)]"
                  style={{ '--mx': mx, '--my': my, '--dx': dx, '--dy': dy }}
                >
                  <img src={logo.escuro} alt={nome} width={logo.w} height={logo.h} />
                </li>
              )
            })}
          </ul>
        </div>

        <Botao href={WHATSAPP} variante="escuro" className="lg:hidden">Quero conhecer o Grupo W3</Botao>
      </div>
    </section>
  )
}

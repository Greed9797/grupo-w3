import SemQuebra from './SemQuebra'

const LIDERANCA = [
  { nome: 'Gabriel Goedert', cargo: 'Head da Agência de Marketplace', foto: 'gabriel' },
  { nome: 'Leonardo Ames', cargo: 'Fundador e CEO do Grupo W3', foto: 'leonardo' },
  { nome: 'Gustavo Hofmann', cargo: 'Fundador e CMO do Grupo W3', foto: 'gustavo' },
]

export default function QuemSomos() {
  return (
    <section id="quem-somos" className="bg-noite py-[72px] lg:pb-20 lg:pt-32">
      <div className="caixa flex flex-col gap-9 lg:gap-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2 className="titulo-g max-w-[736px]">Não somos uma empresa de promessa. Somos uma estrutura operacional.</h2>
          <div className="texto flex max-w-[480px] flex-col gap-4 text-claro-suave">
            <p><SemQuebra>O grupo nasceu em 2024, em Blumenau – SC, com um objetivo claro: ser o maior ecossistema de e-commerce do Brasil.</SemQuebra></p>
            <p>Atendemos marcas do país inteiro que desejam escalar com margem, previsibilidade e profissionalização.</p>
          </div>
        </div>

        {/* A ordem no desktop segue para onde cada um olha; no celular, os fundadores vêm primeiro. */}
        <ul className="flex flex-col-reverse gap-3 lg:flex-row lg:justify-center lg:gap-8">
          {LIDERANCA.map(({ nome, cargo, foto }) => (
            <li key={nome} className="flex items-center gap-5 overflow-hidden rounded-[28px] bg-noite-alta pr-5 lg:w-[300px] lg:flex-col lg:gap-0 lg:rounded-none lg:bg-transparent lg:pr-0 lg:text-center">
              <img
                src={`/images/home/${foto}.webp`}
                alt=""
                width="532"
                height="665"
                loading="lazy"
                decoding="async"
                className="h-[168px] w-[140px] shrink-0 object-cover object-top lg:h-80 lg:w-64 lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent),linear-gradient(#000_62%,transparent)]"
              />
              <div className="lg:-mt-6">
                <h3 className="titulo-pp lg:text-[28px] lg:leading-[1.18]">{nome}</h3>
                <p className="mt-1 text-[15px] leading-normal text-claro-suave lg:text-[17px]">{cargo}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-[18px] rounded-[28px] bg-noite-alta px-6 pb-7 pt-6 lg:flex-row lg:items-center lg:gap-10 lg:rounded-full lg:py-8 lg:pl-8 lg:pr-12">
          <div className="flex shrink-0">
            {[1, 2, 3, 4].map((n) => (
              <img key={n} src={`/images/home/equipe-${n}.webp`} alt="" width="192" height="192" loading="lazy" decoding="async" className="size-[72px] rounded-full ring-[5px] ring-noite-alta [&+&]:-ml-[15px] lg:size-24 lg:[&+&]:-ml-5" />
            ))}
          </div>
          <h3 className="titulo-pp text-balance lg:w-[240px] lg:shrink-0">Mais de 30 profissionais em Blumenau</h3>
          <p className="texto text-claro-suave max-lg:-mt-2.5">Comercial, entrega, marketing, operação estratégica e liderança no mesmo endereço. Aqui, a estratégia nasce da operação diária.</p>
        </div>
      </div>
    </section>
  )
}

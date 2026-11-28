export default function QuemSomos() {
  return (
    <section id="quem-somos" className="w3-sec">
      <div className="w3-wrap w3-about">
        <div>
          <h2 className="w3-h2">Quem somos</h2>
          <p className="w3-about__big">O Ecossistema W3 é um grupo empresarial especializado em aceleração e estruturação de e&#8209;commerces.</p>
          <div className="w3-about__txt">
            <p className="w3-lead">Não somos uma empresa de promessa, somos uma estrutura operacional de resultado e performance. Fundado em 2024, com base estratégica em Blumenau – SC, o grupo nasceu com um objetivo claro: Ser o maior ecossistema de e-commerce do Brasil.</p>
            <p className="w3-lead">Atuamos nacionalmente, atendendo marcas que desejam escalar com margem, previsibilidade e profissionalização.</p>
          </div>
        </div>
        <img src="/images/quem-somos.webp" srcSet="/images/quem-somos-322.webp 322w, /images/quem-somos.webp 387w" sizes="(max-width: 767px) calc(100vw - 40px), 387px" alt="Grupo W3" width="387" height="387" loading="lazy" />
      </div>
    </section>
  )
}

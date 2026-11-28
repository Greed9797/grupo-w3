const nums = [
  ['30+', 'profissionais no time interno'],
  ['2024', 'ano de fundação, em Blumenau – SC'],
  ['5', 'soluções integradas no ecossistema'],
  ['3º', 'maior e-commerce de moda infantil do Brasil'],
]

export default function Numeros() {
  return (
    <section className="w3-dark w3-sec" aria-label="O grupo em números" style={{ paddingTop: 'clamp(40px,6vw,80px)', paddingBottom: 'clamp(48px,7vw,96px)' }}>
      <div className="w3-wrap w3-nums">
        {nums.map(([n, t]) => <div key={n} className="w3-num"><b>{n}</b><span>{t}</span></div>)}
      </div>
    </section>
  )
}

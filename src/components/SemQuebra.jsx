// "e-commerce" não pode partir no hífen, e a Host Grotesk não tem o hífen inseparável.
export default function SemQuebra({ children }) {
  return children
    .split(/(e-commerces?)/i)
    .map((parte, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{parte}</span> : parte))
}

import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ecossistema from './components/Ecossistema'
import Solucoes from './components/Solucoes'
import QuemSomos from './components/QuemSomos'
import Resultados from './components/Resultados'
import Proposito from './components/Proposito'
import Contato from './components/Contato'
import Footer from './components/Footer'

export default function App() {
  // O navegador procura a âncora antes de o React montar as seções; o menu do /blog chega por aqui.
  // Ao recarregar ou voltar, o navegador já devolve a posição de leitura.
  useEffect(() => {
    if (performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Ecossistema />
        <Solucoes />
        <QuemSomos />
        <Resultados />
        <Proposito />
        <Contato />
      </main>
      <Footer />
    </>
  )
}

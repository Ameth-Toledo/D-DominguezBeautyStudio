import { useEffect } from 'react'
import './App.css'
import Header from './shared/components/Header'
import Hero from './shared/components/Hero'
import Footer from './shared/components/Footer'
import Marquee from './features/home/components/Marquee'
import Services from './features/home/components/Services'
import Process from './features/home/components/Process'
import Gallery from './features/home/components/Gallery'
import About from './features/home/components/About'
import Contact from './features/home/components/Contact'
import WhatsAppButton from './features/home/components/WhatsAppButton'
import { ScrollTrigger } from './shared/lib/gsap'
import { initSmoothScroll } from './shared/lib/smoothScroll'

function App() {
  useEffect(() => {
    const destroy = initSmoothScroll()
    // Recalcula las posiciones cuando cargan las fuentes y las imágenes
    const refresh = () => ScrollTrigger.refresh()
    document.fonts.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => {
      window.removeEventListener('load', refresh)
      destroy()
    }
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Process />
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App

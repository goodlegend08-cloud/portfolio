import { useState } from 'react'
import SmoothScroll from './components/SmoothScroll'
import Cursor from './components/Cursor'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import BackToTop from './components/BackToTop'
import Chatbot from './components/Chatbot'

import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SmoothScroll />
      <Cursor />
      <Preloader onReady={() => setReady(true)} />
      <Navbar />
      <main id="main-content">
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <Chatbot />
    </>
  )
}

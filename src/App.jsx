import useMotion from './hooks/useMotion.js'
import BackgroundCanvas from './components/BackgroundCanvas.jsx'
import CursorFX from './components/CursorFX.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Bento from './components/Bento.jsx'
import Stats from './components/Stats.jsx'
import Whisper from './components/Whisper.jsx'
import TheQuestion from './components/TheQuestion.jsx'
import Rebuildings from './components/Rebuildings.jsx'
import Singing from './components/Singing.jsx'
import Themes from './components/Themes.jsx'
import Takeaways from './components/Takeaways.jsx'
import Book from './components/Book.jsx'
import Gallery from './components/Gallery.jsx'
import Faq from './components/Faq.jsx'
import Invite from './components/Invite.jsx'
import Footer from './components/Footer.jsx'
import StickyCTA from './components/StickyCTA.jsx'

export default function App() {
  useMotion()
  return (
    <>
      <div className="curtain" aria-hidden="true">
        <span className="curtain-sign">
          <span className="curtain-sign-ink">Nandita Thakur</span>
          <span className="curtain-sign-rule" />
        </span>
      </div>
      <BackgroundCanvas />
      <CursorFX />
      <Header />
      <main>
        <Hero />
        <Bento />
        <Stats />
        <Whisper />
        <TheQuestion />
        <Rebuildings />
        <Singing />
        <Themes />
        <Takeaways />
        <Book />
        <Gallery />
        <Faq />
        <Invite />
      </main>
      <Footer />
      <StickyCTA />
    </>
  )
}

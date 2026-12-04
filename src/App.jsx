import { useCallback, useState } from 'react'
import useSmoothScroll from './hooks/useSmoothScroll.js'
import useScrollReveals from './hooks/useScrollReveals.js'
import { prefersReducedMotion } from './lib/motion.js'
import Preloader from './components/Preloader.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Credits from './components/Credits.jsx'
import Story from './components/Story.jsx'
import TheQuestion from './components/TheQuestion.jsx'
import Rebuildings from './components/Rebuildings.jsx'
import Singing from './components/Singing.jsx'
import Themes from './components/Themes.jsx'
import Takeaways from './components/Takeaways.jsx'
import Rooms from './components/Rooms.jsx'
import Book from './components/Book.jsx'
import Faq from './components/Faq.jsx'
import Invite from './components/Invite.jsx'
import Footer from './components/Footer.jsx'
import { Marquee } from './components/ui.jsx'
import { topics } from './content/home.js'

// One continuous show: the stage (Hero), six chapters of her story and work,
// then the practical acts for organisers. Each act has its own staging.
export default function App() {
  const [ready, setReady] = useState(() => prefersReducedMotion())
  const onIntroDone = useCallback(() => setReady(true), [])
  useSmoothScroll()
  useScrollReveals()

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      {!ready && <Preloader onDone={onIntroDone} />}
      <Header />
      <main id="main">
        <Hero ready={ready} />
        <Marquee className="band" items={topics.map((t) => t.title)} />
        <Credits />
        <Story />
        <TheQuestion />
        <Rebuildings />
        <Singing />
        <Themes />
        <Takeaways />
        <Rooms />
        <Book />
        <Faq />
        <Invite />
      </main>
      <Footer />
    </>
  )
}

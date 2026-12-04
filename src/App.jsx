import useReveal from './hooks/useReveal.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Story from './components/Story.jsx'
import TheQuestion from './components/TheQuestion.jsx'
import Rebuildings from './components/Rebuildings.jsx'
import Singing from './components/Singing.jsx'
import Themes from './components/Themes.jsx'
import Rooms from './components/Rooms.jsx'
import Book from './components/Book.jsx'
import Faq from './components/Faq.jsx'
import Invite from './components/Invite.jsx'
import Footer from './components/Footer.jsx'
import StickyCTA from './components/StickyCTA.jsx'

// The page reads as one long-form feature: a cover (Hero), six numbered
// chapters of her story and work, then the practical pages for organisers.
export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Story />
        <TheQuestion />
        <Rebuildings />
        <Singing />
        <Themes />
        <Rooms />
        <Book />
        <Faq />
        <Invite />
      </main>
      <Footer />
      <StickyCTA />
    </>
  )
}

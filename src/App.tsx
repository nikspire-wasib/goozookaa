import { useSmoothScroll } from './lib/motion'
import Nav from './sections/Nav'
import Hero from './sections/Hero'
import BlockTicker from './sections/BlockTicker'
import HowItWorks from './sections/HowItWorks'
import Kits from './sections/Kits'
import ScreenFree from './sections/ScreenFree'
import Checked from './sections/Checked'
import Quiz from './sections/Quiz'
import Waitlist from './sections/Waitlist'
import Tips from './sections/Tips'
import Faq from './sections/Faq'
import Footer from './sections/Footer'
import Policies from './components/Policies'

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Nav />
      <main className="site-main">
        <Hero />
        <BlockTicker />
        <HowItWorks />
        <Kits />
        <ScreenFree />
        <Checked />
        <Quiz />
        <Waitlist />
        <Tips />
        <Faq />
      </main>
      <Footer />
      <Policies />
    </>
  )
}

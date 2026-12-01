import { MotionConfig } from 'motion/react'
import Header from './components/Header'
import Menu from './components/Menu'
import Reviews from './components/Reviews'
import Newsletter from './components/Newsletter'
import { Hero, Story, Signature, Gallery, Visit, Footer } from './components/Sections'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero /><Story /><Menu /><Signature /><Gallery /><Reviews /><Visit /><Newsletter />
      </main>
      <Footer />
    </MotionConfig>
  )
}

import NavBar from '@/components/NavBar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Products from '@/components/Products'
import Values from '@/components/Values'
import JoinSection from '@/components/JoinSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <NavBar />
      <Hero />
      <About />
      <Products />
      <Values />
      <JoinSection />
      <Footer />
    </main>
  )
}

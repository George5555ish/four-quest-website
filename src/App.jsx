import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Transformers from './components/Transformers'
import Team from './components/Team'
import Partners from './components/Partners'
import WhyChooseUs from './components/WhyChooseUs'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Transformers />
        <Team />
        <Partners />
        <WhyChooseUs />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App

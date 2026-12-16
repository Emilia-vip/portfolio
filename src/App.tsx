import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import AboutMe from "./Page/AboutMe"
import Projects from "./components/Projects"
import Timeline from "./components/Timeline"
import Contact from "./Page/Contact"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="grain min-h-screen bg-ink text-cream overflow-x-clip">
      <Navbar />

      <main>
        <Hero />
        <AboutMe />
        <Projects />
        <Timeline />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App

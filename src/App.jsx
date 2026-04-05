import './App.css'
import PortfolioNavbar from './Navbar'
import Language from './Language'
import SkillSection from './SkillSection'
import Contact from './Contact'
import Footer from './Footer'
import Services from './Service'
import Projects from './Project'
import CaseStudies from './CaseStudies'
import Testimonials from './Testimonials'


function App() {


  return (
    <div>
      <PortfolioNavbar/>
      <Language/>
      <SkillSection/>
      <Services/>
      <Projects/>
      <CaseStudies/>
      <Testimonials/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App

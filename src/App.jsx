import Navbar from "./Components/Navbar.jsx"
import Hero from "./Components/Hero.jsx"
import ProjectMan from "./Components/ProjectMan.jsx"
import Extension from "./Components/Extension.jsx"
import { Custome } from "./Components/Custome.jsx"
import Plan from "./Components/Plan.jsx"
import Sponser from "./Components/Sponser.jsx"
import Client from "./Components/Client .jsx"
import Footer from "./Components/Footer.jsx"



const App = () => {
  return (
    <div className="body bg-[#043873] w-full h-150">
      <Navbar />
      <Hero />
      <ProjectMan/>
      <Extension/>
      <Custome/>
      <Plan/>
      <Sponser/>
      <Client/>
      <Footer/>
    </div>
   
  )
}

export default App

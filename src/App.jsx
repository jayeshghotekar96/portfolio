import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import TechStack from "./components/TechStack";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Certifications from "./components/Certifications";

import CodingProfiles from "./components/CodingProfiles";
import Timeline from "./components/Timeline";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-background">
        <div className="bg-noise"></div>
        <div className="fixed top-[-50%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-accent/20 blur-[120px] mix-blend-screen pointer-events-none animate-blob"></div>
        <div className="fixed top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-secondary/20 blur-[120px] mix-blend-screen pointer-events-none animate-blob animation-delay-2000"></div>
        
        <CustomCursor />
        <Navbar />
        
        <main className="relative z-10 flex flex-col items-center w-full">
          <Hero />
          <About />
          <Skills />
          <TechStack />
          <Experience />
          <Projects />
          <Education />
          <Achievements />
          <Certifications />

          <CodingProfiles />
          <Timeline />
          <Testimonials />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

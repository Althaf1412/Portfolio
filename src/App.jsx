import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Preloader from "./components/ui/Preloader";

import Hero from "./sections/Hero";
import About from "./sections/About";
import WhatIDo from "./sections/WhatIDo";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import TechStack from "./sections/TechStack";
import Education from "./sections/Education";
import Contact from "./sections/Contact";

import "./styles/variables.css";
import "./styles/global.css";
import "./styles/animations.css";

export default function App() {
  return (
    <div className="portfolio-app">
      <Preloader visible={false} />

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <WhatIDo />
        <Experience />
        <Projects />
        <TechStack />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
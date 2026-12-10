import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Certifications from './sections/Certifications';
import Cybersecurity from './sections/Cybersecurity';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import LoadSplash from './components/LoadSplash';
export default function App() {
  return (
    <>
      <LoadSplash />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Cybersecurity />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

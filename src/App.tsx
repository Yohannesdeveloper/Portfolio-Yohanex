import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMagneticButtons } from "./hooks/useMagneticButtons";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Achievements from "./components/Achievements";

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true);
  useMagneticButtons();

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-500 pt-16">
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
      />

      <section id="home" className="scroll-mt-16">
        <Hero />
      </section>

      <TrustedBy />

      <section id="about" className="scroll-mt-16">
        <About />
      </section>
      <section id="achievments" className="scroll-mt-16">
        <Achievements />
      </section>

      <section id="portfolio" className="scroll-mt-16">
        <Portfolio />
      </section>
      <section id="pricing" className="scroll-mt-16">
        <Pricing />
      </section>
      <section id="Testimonials" className="scroll-mt-16">
        <Testimonials />
      </section>

      <section id="contact" className="scroll-mt-16">
        <Contact />
      </section>

      <section id="footer" className="scroll-mt-16">
        <Footer />
      </section>
    </div>
  );
};

export default App;

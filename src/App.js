import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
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
const App = () => {
    const [darkMode, setDarkMode] = useState(true);
    useMagneticButtons();
    useEffect(() => {
        const root = window.document.documentElement;
        if (darkMode) {
            root.classList.add("dark");
        }
        else {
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
        const updateLenis = (time) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(updateLenis);
        gsap.ticker.lagSmoothing(0);
        return () => {
            gsap.ticker.remove(updateLenis);
            lenis.destroy();
        };
    }, []);
    return (_jsxs("div", { className: "min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-500 pt-16", children: [_jsx(Navbar, { darkMode: darkMode, toggleDarkMode: () => setDarkMode(!darkMode) }), _jsx("section", { id: "home", className: "scroll-mt-16", children: _jsx(Hero, {}) }), _jsx(TrustedBy, {}), _jsx("section", { id: "about", className: "scroll-mt-16", children: _jsx(About, {}) }), _jsx("section", { id: "achievments", className: "scroll-mt-16", children: _jsx(Achievements, {}) }), _jsx("section", { id: "portfolio", className: "scroll-mt-16", children: _jsx(Portfolio, {}) }), _jsx("section", { id: "pricing", className: "scroll-mt-16", children: _jsx(Pricing, {}) }), _jsx("section", { id: "Testimonials", className: "scroll-mt-16", children: _jsx(Testimonials, {}) }), _jsx("section", { id: "contact", className: "scroll-mt-16", children: _jsx(Contact, {}) }), _jsx("section", { id: "footer", className: "scroll-mt-16", children: _jsx(Footer, {}) })] }));
};
export default App;

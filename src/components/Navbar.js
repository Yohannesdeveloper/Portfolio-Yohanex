import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";
import { Bot, ChevronDown, CreditCard, Image as ImageIcon, Monitor, } from "lucide-react";
import CircularText from "./CircularText";
const NAV_LINKS = [
    "Home",
    "About",
    "Achievments",
    "Portfolio",
    "Pricing",
    "Contact",
];
const PORTFOLIO_SECTIONS = [
    {
        title: "Websites",
        subtitle: "ERP, SaaS & platforms",
        targetId: "portfolio-websites",
        icon: Monitor,
    },
    {
        title: "Chatbots",
        subtitle: "Telegram bots & channels",
        targetId: "portfolio-chatbots",
        icon: Bot,
    },
    {
        title: "Thumbnails",
        subtitle: "YouTube & visual hooks",
        targetId: "portfolio-thumbnails",
        icon: ImageIcon,
    },
    {
        title: "Business Cards",
        subtitle: "Print & brand identity",
        targetId: "portfolio-business-cards",
        icon: CreditCard,
    },
];
const Navbar = ({ darkMode, toggleDarkMode }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [megaOpen, setMegaOpen] = useState(false);
    const [hoveredLink, setHoveredLink] = useState(null);
    const [activeLink, setActiveLink] = useState("Home");
    const handleScroll = (label, customTargetId) => {
        setActiveLink(label);
        const id = customTargetId ?? label.toLowerCase();
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
            setMenuOpen(false);
            setMegaOpen(false);
        }
    };
    const currentHighlight = hoveredLink ?? activeLink;
    return (_jsxs("nav", { onMouseLeave: () => {
            setHoveredLink(null);
            setMegaOpen(false);
        }, className: "fixed top-3 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-6xl bg-transparent backdrop-blur-md backdrop-saturate-150 border border-white/25 dark:border-white/15 text-black dark:text-white rounded-2xl shadow-lg z-30 transition duration-300", children: [_jsxs("div", { className: "px-4 md:px-10 flex justify-between items-center h-[84px]", children: [_jsx("div", { className: "text-1xl font-bold", children: _jsx("button", { type: "button", onClick: () => handleScroll("Home", "hero"), "aria-label": "Scroll to top", className: "focus:outline-none", children: _jsx(CircularText, { text: "YOHANEX*", spinDuration: 20, onHover: "speedUp", className: "w-[100px] h-[95px] !text-black dark:!text-cyan-400" }) }) }), _jsxs("div", { className: "space-x-4 md:space-x-6 flex items-center", children: [_jsx("ul", { className: "hidden md:flex items-center gap-1 p-1 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04]", children: NAV_LINKS.map((link) => {
                                    const isHighlighted = currentHighlight === link;
                                    const isPortfolio = link === "Portfolio";
                                    return (_jsx("li", { className: "relative", children: _jsxs("button", { type: "button", onMouseEnter: () => {
                                                setHoveredLink(link);
                                                setMegaOpen(isPortfolio);
                                            }, onFocus: () => {
                                                setHoveredLink(link);
                                                if (isPortfolio)
                                                    setMegaOpen(true);
                                            }, onClick: () => handleScroll(link), "aria-expanded": isPortfolio ? megaOpen : undefined, className: `relative z-10 inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${isHighlighted
                                                ? "text-white"
                                                : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"}`, children: [isHighlighted && (_jsx(motion.span, { layoutId: "navOriginAwarePill", transition: {
                                                        type: "spring",
                                                        stiffness: 420,
                                                        damping: 32,
                                                    }, className: "absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 shadow-md" })), link, isPortfolio && (_jsx(ChevronDown, { "aria-hidden": "true", className: `w-3.5 h-3.5 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}` }))] }) }, link));
                                }) }), _jsxs(motion.label, { whileTap: { scale: 0.95 }, className: "relative inline-flex items-center cursor-pointer select-none", children: [_jsx("input", { type: "checkbox", checked: darkMode, onChange: toggleDarkMode, "aria-label": "Toggle dark mode", className: "sr-only peer" }), _jsx("div", { className: "w-14 h-8 bg-gray-200 rounded-full dark:bg-gray-600 peer-checked:bg-gradient-to-tr peer-checked:from-black peer-checked:to-gray-800 dark:peer-checked:from-white dark:peer-checked:to-gray-300 transition-colors duration-300" }), _jsx(motion.span, { initial: false, animate: {
                                            x: darkMode ? 24 : 0,
                                            scaleX: [1, 1.38, 0.9, 1],
                                            scaleY: [1, 0.72, 1.1, 1],
                                        }, transition: {
                                            x: { type: "spring", stiffness: 520, damping: 28 },
                                            scaleX: {
                                                duration: 0.42,
                                                times: [0, 0.35, 0.7, 1],
                                                ease: "easeOut",
                                            },
                                            scaleY: {
                                                duration: 0.42,
                                                times: [0, 0.35, 0.7, 1],
                                                ease: "easeOut",
                                            },
                                        }, className: "absolute left-1 top-1 w-6 h-6 bg-white dark:bg-black rounded-full shadow-md flex items-center justify-center origin-center", children: _jsx(motion.span, { initial: { rotate: -90, scale: 0.6, opacity: 0 }, animate: { rotate: 0, scale: 1, opacity: 1 }, transition: { duration: 0.25 }, className: "flex items-center justify-center", children: darkMode ? (_jsx(FaMoon, { "aria-hidden": "true", className: "text-yellow-400 text-sm" })) : (_jsx(FaSun, { "aria-hidden": "true", className: "text-blue-400 text-sm" })) }, darkMode ? "moon" : "sun") })] }), _jsx("button", { type: "button", "aria-label": menuOpen ? "Close navigation menu" : "Open navigation menu", "aria-expanded": menuOpen, className: "md:hidden ml-2 p-2 rounded-xl text-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors", onClick: () => setMenuOpen(!menuOpen), children: menuOpen ? (_jsx(FaTimes, { "aria-hidden": "true" })) : (_jsx(FaBars, { "aria-hidden": "true" })) })] })] }), _jsx(AnimatePresence, { children: megaOpen && (_jsx(motion.div, { initial: { opacity: 0, scale: 0.96, y: -8 }, animate: { opacity: 1, scale: 1, y: 0 }, exit: { opacity: 0, scale: 0.96, y: -8 }, transition: { type: "spring", stiffness: 380, damping: 28 }, style: { transformOrigin: "top center" }, className: "hidden md:block border-t border-black/10 dark:border-white/10 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl rounded-b-2xl px-6 py-5 shadow-2xl", children: _jsx("div", { className: "grid grid-cols-4 gap-4", children: PORTFOLIO_SECTIONS.map((section) => {
                            const Icon = section.icon;
                            return (_jsxs("button", { type: "button", onClick: () => handleScroll("Portfolio", section.targetId), className: "group flex items-center gap-3 text-left p-3.5 rounded-2xl border border-black/5 dark:border-white/10 hover:border-pink-500/40 dark:hover:border-cyan-400/40 hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-all", children: [_jsx("span", { className: "w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-pink-500/15 to-purple-500/15 dark:from-cyan-400/20 dark:to-blue-500/20 text-pink-600 dark:text-cyan-300 group-hover:scale-110 transition-transform shrink-0", children: _jsx(Icon, { "aria-hidden": "true", className: "w-5 h-5" }) }), _jsxs("div", { className: "min-w-0", children: [_jsx("div", { className: "text-sm font-bold text-gray-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-cyan-300 transition-colors truncate", children: section.title }), _jsx("div", { className: "text-xs text-gray-500 dark:text-gray-400 truncate", children: section.subtitle })] })] }, section.targetId));
                        }) }) })) }), _jsx(AnimatePresence, { children: menuOpen && (_jsx(motion.div, { initial: { opacity: 0, scale: 0.92, y: -8 }, animate: { opacity: 1, scale: 1, y: 0 }, exit: { opacity: 0, scale: 0.92, y: -8 }, transition: { type: "spring", stiffness: 380, damping: 28 }, style: { transformOrigin: "top right" }, className: "md:hidden border-t border-gray-200/50 dark:border-white/10 px-6 py-4 rounded-b-2xl", children: _jsx("ul", { className: "flex flex-col gap-2", children: NAV_LINKS.map((link, idx) => {
                            const isActive = activeLink === link;
                            return (_jsxs(motion.li, { initial: { opacity: 0, x: 12 }, animate: { opacity: 1, x: 0 }, transition: { delay: idx * 0.04, duration: 0.2 }, children: [_jsx("button", { type: "button", onClick: () => handleScroll(link), className: `w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive
                                            ? "bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white shadow-sm"
                                            : "hover:bg-black/5 dark:hover:bg-white/10"}`, children: link }), link === "Portfolio" && (_jsx("div", { className: "mt-1.5 pl-4 grid grid-cols-2 gap-1.5", children: [
                                            { label: "Websites", id: "portfolio-websites" },
                                            { label: "Chatbots", id: "portfolio-chatbots" },
                                            { label: "Thumbnails", id: "portfolio-thumbnails" },
                                            { label: "Business Cards", id: "portfolio-business-cards" },
                                        ].map((sub) => (_jsx("button", { type: "button", onClick: () => handleScroll("Portfolio", sub.id), className: "text-left px-3 py-1.5 rounded-lg text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors", children: sub.label }, sub.id))) }))] }, link));
                        }) }) })) })] }));
};
export default Navbar;

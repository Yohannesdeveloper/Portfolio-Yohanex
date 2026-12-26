import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";
import {
  Bot,
  ChevronDown,
  CreditCard,
  Image as ImageIcon,
  Monitor,
} from "lucide-react";
import CircularText from "./CircularText";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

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

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [activeLink, setActiveLink] = useState<string>("Home");

  const handleScroll = (label: string, customTargetId?: string) => {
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

  return (
    <nav
      onMouseLeave={() => {
        setHoveredLink(null);
        setMegaOpen(false);
      }}
      className="fixed top-3 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-6xl bg-transparent backdrop-blur-md backdrop-saturate-150 border border-white/25 dark:border-white/15 text-black dark:text-white rounded-2xl shadow-lg z-30 transition duration-300"
    >
      <div className="px-4 md:px-10 flex justify-between items-center h-[84px]">
        {/* Logo */}
        <div className="text-1xl font-bold">
          <button
            type="button"
            onClick={() => handleScroll("Home", "hero")}
            aria-label="Scroll to top"
            className="focus:outline-none"
          >
            <CircularText
              text="YOHANEX*"
              spinDuration={20}
              onHover="speedUp"
              className="w-[100px] h-[95px] !text-black dark:!text-cyan-400"
            />
          </button>
        </div>

        <div className="space-x-4 md:space-x-6 flex items-center">
          {/* Desktop origin-aware links */}
          <ul className="hidden md:flex items-center gap-1 p-1 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04]">
            {NAV_LINKS.map((link) => {
              const isHighlighted = currentHighlight === link;
              const isPortfolio = link === "Portfolio";
              return (
                <li key={link} className="relative">
                  <button
                    type="button"
                    onMouseEnter={() => {
                      setHoveredLink(link);
                      setMegaOpen(isPortfolio);
                    }}
                    onFocus={() => {
                      setHoveredLink(link);
                      if (isPortfolio) setMegaOpen(true);
                    }}
                    onClick={() => handleScroll(link)}
                    aria-expanded={isPortfolio ? megaOpen : undefined}
                    className={`relative z-10 inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                      isHighlighted
                        ? "text-white"
                        : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="navOriginAwarePill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 shadow-md"
                      />
                    )}
                    {link}
                    {isPortfolio && (
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          megaOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Dark mode toggle with squash & stretch */}
          <motion.label
            whileTap={{ scale: 0.95 }}
            className="relative inline-flex items-center cursor-pointer select-none"
          >
            <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="sr-only peer"
            />
            <div className="w-14 h-8 bg-gray-200 rounded-full dark:bg-gray-600 peer-checked:bg-gradient-to-tr peer-checked:from-black peer-checked:to-gray-800 dark:peer-checked:from-white dark:peer-checked:to-gray-300 transition-colors duration-300" />
            <motion.span
              initial={false}
              animate={{
                x: darkMode ? 24 : 0,
                scaleX: [1, 1.38, 0.9, 1],
                scaleY: [1, 0.72, 1.1, 1],
              }}
              transition={{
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
              }}
              className="absolute left-1 top-1 w-6 h-6 bg-white dark:bg-black rounded-full shadow-md flex items-center justify-center origin-center"
            >
              <motion.span
                key={darkMode ? "moon" : "sun"}
                initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="flex items-center justify-center"
              >
                {darkMode ? (
                  <FaMoon aria-hidden="true" className="text-yellow-400 text-sm" />
                ) : (
                  <FaSun aria-hidden="true" className="text-blue-400 text-sm" />
                )}
              </motion.span>
            </motion.span>
          </motion.label>

          {/* Hamburger (mobile only) */}
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="md:hidden ml-2 p-2 rounded-xl text-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <FaTimes aria-hidden="true" />
            ) : (
              <FaBars aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Portfolio Mega Menu (Headings Only) */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            style={{ transformOrigin: "top center" }}
            className="hidden md:block border-t border-black/10 dark:border-white/10 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl rounded-b-2xl px-6 py-5 shadow-2xl"
          >
            <div className="grid grid-cols-4 gap-4">
              {PORTFOLIO_SECTIONS.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.targetId}
                    type="button"
                    onClick={() => handleScroll("Portfolio", section.targetId)}
                    className="group flex items-center gap-3 text-left p-3.5 rounded-2xl border border-black/5 dark:border-white/10 hover:border-pink-500/40 dark:hover:border-cyan-400/40 hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-all"
                  >
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-pink-500/15 to-purple-500/15 dark:from-cyan-400/20 dark:to-blue-500/20 text-pink-600 dark:text-cyan-300 group-hover:scale-110 transition-transform shrink-0">
                      <Icon aria-hidden="true" className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-cyan-300 transition-colors truncate">
                        {section.title}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {section.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Origin-aware Mobile Menu (expands from top-right trigger) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -8 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            style={{ transformOrigin: "top right" }}
            className="md:hidden border-t border-gray-200/50 dark:border-white/10 px-6 py-4 rounded-b-2xl"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeLink === link;
                return (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                  >
                    <button
                      type="button"
                      onClick={() => handleScroll(link)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-gradient-to-r from-pink-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white shadow-sm"
                          : "hover:bg-black/5 dark:hover:bg-white/10"
                      }`}
                    >
                      {link}
                    </button>
                    {link === "Portfolio" && (
                      <div className="mt-1.5 pl-4 grid grid-cols-2 gap-1.5">
                        {[
                          { label: "Websites", id: "portfolio-websites" },
                          { label: "Chatbots", id: "portfolio-chatbots" },
                          { label: "Thumbnails", id: "portfolio-thumbnails" },
                          { label: "Business Cards", id: "portfolio-business-cards" },
                        ].map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => handleScroll("Portfolio", sub.id)}
                            className="text-left px-3 py-1.5 rounded-lg text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

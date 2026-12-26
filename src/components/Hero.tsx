import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SplashCursor from "./SplashCursor";
import SplitText from "./SplitText";

const HERO_ROLES = [
  {
    article: "a",
    text: "Full Stack Developer",
    gradient:
      "bg-gradient-to-r from-pink-500 to-purple-500 dark:from-cyan-400 dark:to-blue-500 text-transparent bg-clip-text",
  },
  {
    article: "an",
    text: "AI Chatbot Developer",
    gradient:
      "bg-gradient-to-r from-indigo-500 to-cyan-500 dark:from-purple-400 dark:to-pink-500 text-transparent bg-clip-text",
  },
  {
    article: "a",
    text: "Graphics Designer",
    gradient:
      "bg-gradient-to-r from-yellow-500 to-red-500 dark:from-teal-400 dark:to-lime-500 text-transparent bg-clip-text",
  },
];

const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  const currentRole = HERO_ROLES[roleIndex];

  const handleAnimationComplete = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 1800);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col md:flex-row items-center bg-white dark:bg-black text-black dark:text-white transition duration-500"
    >
      {/* Ribbons or Cursor Animation */}
      <SplashCursor />

      {/* Left Text Content */}
      <div className="relative z-10 w-full md:w-[54%] p-6 md:pl-14 lg:pl-16 md:pr-6 text-center md:text-left space-y-3">
        <h2 className="text-[clamp(2rem,3.9vw,3.75rem)] font-extrabold tracking-tight leading-[1.12]">
          <span className="block">
            I am{" "}
            <AnimatePresence mode="wait">
              <motion.span
                key={`article-${currentRole.article}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="inline-block"
              >
                {currentRole.article}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="inline-block whitespace-nowrap">
            <AnimatePresence mode="wait">
              <motion.span
                key={`role-${roleIndex}`}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="inline-block"
              >
                <SplitText
                  text={currentRole.text}
                  charClassName={currentRole.gradient}
                  effect="rise"
                  splitType="chars"
                  delay={50}
                  duration={1.25}
                  staggerFrom="start"
                  trigger="mount"
                  hoverEffect="lift"
                  loop={false}
                  mask={false}
                  textAlign="left"
                  onLetterAnimationComplete={handleAnimationComplete}
                />
              </motion.span>
            </AnimatePresence>
          </span>
        </h2>
        <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-xl">
          I build stunning interfaces &amp; high-performance digital experiences.
        </p>
      </div>

      {/* Right Image Fully Visible and Reaching Right Edge */}
      <div className="relative w-full md:w-[46%] h-[400px] md:h-screen overflow-hidden rounded-2xl">
        <img
          src="/Images/IMG_1529.JPG"
          alt="Profile Right"
          className="absolute inset-0 object-cover w-full h-full grayscale hover:grayscale-0 transition duration-700 ease-in-out"
        />
      </div>

      {/* Background Glow Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[500px] h-[750px] bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 opacity-20 blur-2xl rounded-full top-0 left-1/2 md:left-[54%] animate-pulse" />
      </div>
    </section>
  );
};

export default Hero;

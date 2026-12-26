import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

export interface SplitTextProps {
  text: string;
  className?: string;
  charClassName?: string;
  effect?: "rise" | "fade" | "scale";
  splitType?: "chars" | "words";
  delay?: number;
  duration?: number;
  staggerFrom?: "start" | "end" | "center";
  trigger?: "view" | "mount";
  hoverEffect?: "lift" | "none";
  loop?: boolean;
  loopDelay?: number;
  mask?: boolean;
  threshold?: number;
  rootMargin?: string;
  textAlign?: "left" | "center" | "right";
  onLetterAnimationComplete?: () => void;
}

const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = "",
  charClassName = "",
  effect = "rise",
  splitType = "chars",
  delay = 50,
  duration = 1.25,
  staggerFrom = "start",
  trigger = "view",
  hoverEffect = "lift",
  loop = false,
  loopDelay = 1.5,
  mask = false,
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "left",
  onLetterAnimationComplete,
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(trigger === "mount");
  const onCompleteRef = useRef(onLetterAnimationComplete);

  useEffect(() => {
    onCompleteRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  useEffect(() => {
    if (trigger === "mount") {
      setInView(true);
      return;
    }

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [trigger, threshold, rootMargin]);

  const wordGroups = useMemo(() => {
    const words = text.split(" ");
    return words.map((word, wIdx) => ({
      chars: splitType === "words" ? [word] : Array.from(word),
      hasTrailingSpace: wIdx < words.length - 1,
    }));
  }, [text, splitType]);

  useEffect(() => {
    if (!inView || !containerRef.current) return;

    const el = containerRef.current;
    const items = el.querySelectorAll<HTMLElement>("[data-split-item]");
    if (items.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(items, { opacity: 1, y: 0, scale: 1 });
      onCompleteRef.current?.();
      return;
    }

    const fromVars: gsap.TweenVars =
      effect === "rise"
        ? { y: 28, opacity: 0 }
        : effect === "scale"
        ? { scale: 0.7, opacity: 0 }
        : { opacity: 0 };

    const toVars: gsap.TweenVars = {
      y: 0,
      scale: 1,
      opacity: 1,
      duration,
      ease: "power3.out",
      stagger: {
        each: delay / 1000,
        from: staggerFrom,
      },
      onComplete: () => {
        onCompleteRef.current?.();
      },
    };

    const ctx = gsap.context(() => {
      if (loop) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: loopDelay });
        tl.fromTo(items, fromVars, toVars);
      } else {
        gsap.fromTo(items, fromVars, toVars);
      }
    }, containerRef);

    return () => ctx.revert();
  }, [inView, text, effect, delay, duration, staggerFrom, loop, loopDelay]);

  const alignClass =
    textAlign === "center"
      ? "text-center"
      : textAlign === "right"
      ? "text-right"
      : "text-left";

  return (
    <span
      ref={containerRef}
      className={`inline-block ${alignClass} ${className}`}
    >
      <span className="sr-only">{text}</span>
      {wordGroups.map((group, wIdx) => (
        <React.Fragment key={`word-${wIdx}`}>
          <span className="inline-block whitespace-nowrap">
            {group.chars.map((char, cIdx) => (
              <span
                key={`${wIdx}-${cIdx}-${char}`}
                className={
                  mask ? "inline-block overflow-hidden align-top" : "inline-block"
                }
              >
                <span
                  data-split-item
                  aria-hidden="true"
                  className={`inline-block will-change-transform ${
                    hoverEffect === "lift"
                      ? "transition-transform duration-200 hover:-translate-y-1.5 cursor-default"
                      : ""
                  } ${charClassName}`}
                >
                  {char}
                </span>
              </span>
            ))}
          </span>
          {group.hasTrailingSpace && (
            <span className="inline-block" aria-hidden="true">
              {"\u00A0"}
            </span>
          )}
        </React.Fragment>
      ))}
    </span>
  );
};

export default SplitText;

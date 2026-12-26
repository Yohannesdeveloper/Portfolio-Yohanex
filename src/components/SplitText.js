import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
const SplitText = ({ text, className = "", charClassName = "", effect = "rise", splitType = "chars", delay = 50, duration = 1.25, staggerFrom = "start", trigger = "view", hoverEffect = "lift", loop = false, loopDelay = 1.5, mask = false, threshold = 0.1, rootMargin = "-100px", textAlign = "left", onLetterAnimationComplete, }) => {
    const containerRef = useRef(null);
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
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                setInView(true);
                observer.disconnect();
            }
        }, { threshold, rootMargin });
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
        if (!inView || !containerRef.current)
            return;
        const el = containerRef.current;
        const items = el.querySelectorAll("[data-split-item]");
        if (items.length === 0)
            return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            gsap.set(items, { opacity: 1, y: 0, scale: 1 });
            onCompleteRef.current?.();
            return;
        }
        const fromVars = effect === "rise"
            ? { y: 28, opacity: 0 }
            : effect === "scale"
                ? { scale: 0.7, opacity: 0 }
                : { opacity: 0 };
        const toVars = {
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
            }
            else {
                gsap.fromTo(items, fromVars, toVars);
            }
        }, containerRef);
        return () => ctx.revert();
    }, [inView, text, effect, delay, duration, staggerFrom, loop, loopDelay]);
    const alignClass = textAlign === "center"
        ? "text-center"
        : textAlign === "right"
            ? "text-right"
            : "text-left";
    return (_jsxs("span", { ref: containerRef, className: `inline-block ${alignClass} ${className}`, children: [_jsx("span", { className: "sr-only", children: text }), wordGroups.map((group, wIdx) => (_jsxs(React.Fragment, { children: [_jsx("span", { className: "inline-block whitespace-nowrap", children: group.chars.map((char, cIdx) => (_jsx("span", { className: mask ? "inline-block overflow-hidden align-top" : "inline-block", children: _jsx("span", { "data-split-item": true, "aria-hidden": "true", className: `inline-block will-change-transform ${hoverEffect === "lift"
                                    ? "transition-transform duration-200 hover:-translate-y-1.5 cursor-default"
                                    : ""} ${charClassName}`, children: char }) }, `${wIdx}-${cIdx}-${char}`))) }), group.hasTrailingSpace && (_jsx("span", { className: "inline-block", "aria-hidden": "true", children: "\u00A0" }))] }, `word-${wIdx}`)))] }));
};
export default SplitText;

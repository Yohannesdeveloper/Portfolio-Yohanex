import { useEffect } from "react";
import gsap from "gsap";
const SELECTOR = 'button, [role="button"], [data-magnetic], a[class*="rounded-"], a[class*="px-"]';
export function useMagneticButtons() {
    useEffect(() => {
        if (typeof window === "undefined")
            return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        if (!window.matchMedia("(pointer: fine)").matches)
            return;
        let activeTarget = null;
        const coords = new WeakMap();
        const getCoords = (el) => {
            let state = coords.get(el);
            if (!state) {
                state = { x: 0, y: 0 };
                coords.set(el, state);
            }
            return state;
        };
        const applyTranslate = (el, x, y) => {
            el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
        };
        const resetTarget = (target) => {
            const state = getCoords(target);
            gsap.killTweensOf(state);
            gsap.to(state, {
                x: 0,
                y: 0,
                duration: 0.65,
                ease: "elastic.out(1, 0.35)",
                onUpdate: () => applyTranslate(target, state.x, state.y),
                onComplete: () => {
                    target.style.translate = "";
                },
            });
        };
        const handlePointerMove = (e) => {
            const targetNode = e.target;
            const el = targetNode?.closest(SELECTOR);
            if (activeTarget && activeTarget !== el) {
                resetTarget(activeTarget);
                activeTarget = null;
            }
            if (!el || el.hasAttribute("disabled"))
                return;
            const rect = el.getBoundingClientRect();
            // Skip zero-size or tall card-like links; allow full-width buttons and explicit [data-magnetic]
            const isExplicitButton = el.tagName === "BUTTON" ||
                el.getAttribute("role") === "button" ||
                el.hasAttribute("data-magnetic");
            if (rect.width === 0 ||
                rect.height === 0 ||
                rect.height > 140 ||
                (!isExplicitButton && rect.width > 420)) {
                return;
            }
            activeTarget = el;
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const relY = (e.clientY - rect.top) / rect.height - 0.5;
            const moveX = Math.max(-16, Math.min(16, relX * 36));
            const moveY = Math.max(-12, Math.min(12, relY * 28));
            const state = getCoords(el);
            gsap.killTweensOf(state);
            gsap.to(state, {
                x: moveX,
                y: moveY,
                duration: 0.28,
                ease: "power3.out",
                onUpdate: () => applyTranslate(el, state.x, state.y),
            });
        };
        const handlePointerLeaveWindow = () => {
            if (activeTarget) {
                resetTarget(activeTarget);
                activeTarget = null;
            }
        };
        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        document.addEventListener("mouseleave", handlePointerLeaveWindow);
        return () => {
            window.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("mouseleave", handlePointerLeaveWindow);
            if (activeTarget) {
                activeTarget.style.translate = "";
            }
        };
    }, []);
}

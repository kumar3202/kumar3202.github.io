"use client";
import { useEffect } from "react";

/** Fades `.rv` elements up as they come into view, once each. */
export function useReveal() {
    useEffect(() => {
        const targets = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
        if (!targets.length) return;
        if (!("IntersectionObserver" in window)) {
            for (const el of targets) el.classList.add("in");
            return;
        }
        const seen = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    entry.target.classList.add("in");
                    seen.unobserve(entry.target);
                }
            },
            { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
        );
        for (const el of targets) seen.observe(el);
        return () => seen.disconnect();
    }, []);
}

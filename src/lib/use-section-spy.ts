"use client";
import { useEffect } from "react";

/**
 * Lights whichever section is in view, in the nav and on its heading.
 *
 * Measures scroll position rather than using an IntersectionObserver: an
 * observer only fires when a section crosses its band, which gives the wrong
 * answer scrolling up. A line a third down the viewport works both ways.
 */
export function useSectionSpy() {
    useEffect(() => {
        const sections = Array.from(document.querySelectorAll<HTMLElement>("#home,.band"));
        const headings = Array.from(document.querySelectorAll<HTMLElement>(".band h2, .now h2"));
        const subs = Array.from(document.querySelectorAll<HTMLElement>(".subhd"));
        const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("#bar nav a"));
        if (!sections.length) return;

        const spy = () => {
            const line = window.scrollY + innerHeight * 0.32;
            let current = sections[0];
            for (const section of sections) if (section.offsetTop <= line) current = section;
            // The last section can be too short to ever reach the line.
            if (innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
                current = sections[sections.length - 1];
            }
            const id = current.id;

            for (const link of links) {
                const match = link.getAttribute("href") === `#${id}`;
                if (match) link.setAttribute("aria-current", "page");
                else link.removeAttribute("aria-current");
            }

            for (const heading of headings) {
                const own = heading.closest("section") ?? heading.parentElement;
                const mine = own?.id === id || (id === "home" && own?.id === "about");
                heading.classList.toggle("live", Boolean(mine));
            }

            for (const sub of subs) {
                const own = sub.closest("section");
                const top = sub.getBoundingClientRect().top + window.scrollY;
                const on = own?.id === id && line >= top;
                sub.classList.toggle("live", on);
                // A sub-heading and its parent heading lit at once reads as two places at once.
                if (on) for (const h of headings) if (h.closest("section") === own) h.classList.remove("live");
            }
        };

        spy();
        addEventListener("scroll", spy, { passive: true });
        addEventListener("resize", spy);
        return () => {
            removeEventListener("scroll", spy);
            removeEventListener("resize", spy);
        };
    }, []);
}

"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "../data/projects";
import { SectionHeading } from "./section-heading";

/**
 * Two cards per view, scrolled sideways. The bars underneath track the leftmost
 * card; clicking one scrolls to that project.
 *
 * `overflow-x: auto` clips the other axis too, which is why the shelf carries
 * vertical padding and an equal negative margin — without it the hover zoom is cut.
 */
/** Matches `scroll-padding-left` on .shelf, so a snapped card lands at the inset. */
const INSET = 28;

export default function ProjectShelf() {
    const shelf = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);

    const sync = useCallback(() => {
        const el = shelf.current;
        if (!el) return;
        const cards = Array.from(el.querySelectorAll<HTMLElement>(".slide"));
        let best = 0;
        let closest = Infinity;
        cards.forEach((card, i) => {
            const left = card.offsetLeft - el.offsetLeft - INSET;
            const d = Math.abs(left - el.scrollLeft);
            if (d < closest) {
                closest = d;
                best = i;
            }
        });
        // When every card already fits, the first card is the one in view.
        if (el.scrollWidth <= el.clientWidth + 4) best = 0;
        // The last card never reaches the left edge, so the end is its own case.
        else if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 4) best = cards.length - 1;
        setActive(best);
    }, []);

    useEffect(() => {
        const el = shelf.current;
        if (!el) return;
        sync();
        el.addEventListener("scroll", sync, { passive: true });
        addEventListener("resize", sync);
        return () => {
            el.removeEventListener("scroll", sync);
            removeEventListener("resize", sync);
        };
    }, [sync]);

    const go = (i: number) => {
        const el = shelf.current;
        const card = el?.querySelectorAll<HTMLElement>(".slide")[i];
        if (!el || !card) return;
        el.scrollTo({ left: card.offsetLeft - el.offsetLeft - INSET, behavior: "smooth" });
    };

    return (
        <section className="band" id="projects">
            <SectionHeading count={projects.length}>projects</SectionHeading>

            <div className="shelf-wrap">
                <div className="shelf" ref={shelf}>
                    {projects.map((p) => (
                        <article className="slide rv" key={p.slug}>
                            <Link className="shot" href={`/projects/${p.slug}`}>
                                {p.thumb ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={p.thumb} alt={p.name} />
                                ) : (
                                    <span className="ph">screenshot</span>
                                )}
                                <span className="viewpill">view project</span>
                            </Link>

                            <h3>
                                <Link href={`/projects/${p.slug}`}>
                                    {p.name} <em>-&gt;</em>
                                </Link>
                            </h3>
                            <p>{p.description}</p>

                            <p className="plinks">
                                {p.source && <a href={p.source}>source</a>}
                                {p.live && <a href={p.live}>live</a>}
                            </p>
                        </article>
                    ))}
                </div>

                <div className="dots" role="tablist" aria-label="projects">
                    {projects.map((p, i) => (
                        <button
                            key={p.slug}
                            type="button"
                            role="tab"
                            aria-label={p.name}
                            aria-selected={i === active}
                            onClick={() => go(i)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

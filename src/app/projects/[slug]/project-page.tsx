"use client";
import Link from "next/link";
import { useEffect } from "react";
import { projects, type Project, type Shot } from "../../data/projects";
import TopNav from "../../components/top-nav";
import { useReveal } from "@/lib/use-reveal";

/**
 * One template for every case study. The nav lists this page's own sections
 * rather than the site's, and lights whichever one you are reading.
 */
export default function ProjectPage({ project }: { project: Project }) {
    const page = project.page!;
    const next = otherProject(project);
    useReveal();

    // Same measured-line approach as the home page, over this page's headings.
    useEffect(() => {
        const headings = Array.from(document.querySelectorAll<HTMLElement>(".cs h2[id]"));
        const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("#bar nav a"));
        if (!headings.length) return;

        const spy = () => {
            const line = window.scrollY + innerHeight * 0.32;
            let current: HTMLElement | null = null;
            for (const h of headings) if (h.offsetTop <= line) current = h;
            if (innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
                current = headings[headings.length - 1];
            }
            const id = current?.id ?? "";
            for (const h of headings) h.classList.toggle("live", h.id === id);
            for (const link of links) {
                if (id && link.getAttribute("href") === `#${id}`) link.setAttribute("aria-current", "page");
                else link.removeAttribute("aria-current");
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

    return (
        <>
            <TopNav sections={page.sections.map((s) => s.id)} />

            <div id="scroll">
                <div className="sheet">
                    <article className="cs">
                        <Frame className="cover" src={page.cover} label="cover image" alt={project.name} />

                        <Link className="back" href="/#projects">
                            ← projects
                        </Link>

                        <h1>{project.name}</h1>
                        <p className="lede">{page.tagline}</p>
                        <p>{page.intro}</p>

                        <Frame className="shotbox" src={page.hero} label="hero screenshot" alt={project.name} />

                        {page.sections.map((section) => (
                            <div key={section.id}>
                                <h2 className="rv" id={section.id}>
                                    {section.heading}
                                </h2>
                                <p className="rv">{section.text}</p>
                                {section.shots?.some((shot) => shot.src) && (
                                    <Shots shots={section.shots.filter((shot) => shot.src)} />
                                )}
                            </div>
                        ))}

                        <div className="facts rv">
                            {page.facts.map((f) => (
                                <div key={f.label}>
                                    <span>{f.label}</span>
                                    <p>{f.value}</p>
                                </div>
                            ))}
                            <div>
                                <span>Links</span>
                                <p>
                                    {project.live && <a href={project.live}>live</a>}
                                    {project.live && project.source && " / "}
                                    {project.source && <a href={project.source}>source</a>}
                                </p>
                            </div>
                        </div>

                        <div className="ends rv">
                            <Link className="end" href="/#projects">
                                <em>← back</em>
                                <strong>All projects</strong>
                                <small>everything, in one place</small>
                            </Link>
                            {next && (
                                <Link className="end" href={`/projects/${next.slug}`}>
                                    <em>next →</em>
                                    <strong>{next.name}</strong>
                                    <small>{next.description}</small>
                                </Link>
                            )}
                        </div>
                    </article>
                </div>
            </div>
        </>
    );
}

/** An image, or the placeholder frame while there isn't one yet. */
function Frame({ className, src, label, alt }: { className: string; src: string; label: string; alt: string }) {
    return (
        <div className={`${className} rv`}>
            {src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt={alt} />
            ) : (
                <span className="ph">{label}</span>
            )}
        </div>
    );
}

function Shots({ shots }: { shots: Shot[] }) {
    const body = shots.map((shot, i) => (
        <div key={i}>
            <Frame className="shotbox" src={shot.src} label={shot.alt} alt={shot.alt} />
            <p className="cap">
                <b>{shot.lead}</b> {shot.caption}
            </p>
        </div>
    ));
    return shots.length > 1 ? <div className="pair">{body}</div> : <>{body}</>;
}

/** The next project with a write-up, wrapping round; undefined if this is the only one. */
function otherProject(current: Project): Project | undefined {
    const written = projects.filter((p) => p.page);
    if (written.length < 2) return undefined;
    const i = written.findIndex((p) => p.slug === current.slug);
    return written[(i + 1) % written.length];
}

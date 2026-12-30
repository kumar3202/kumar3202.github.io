"use client";
import { useState } from "react";
import { papers, type Paper } from "../data/research";
import { skills } from "../data/skills";
import { SectionHeading, SubHeading } from "./section-heading";
import { withEmphasis } from "@/lib/utils";

export default function Research() {
    return (
        <section className="band" id="research">
            <SectionHeading>research</SectionHeading>

            <div className="rail">
                {papers.map((paper) => (
                    <PaperCard key={paper.doi} paper={paper} />
                ))}
            </div>

            <SubHeading id="skills">skills</SubHeading>

            <div className="skills">
                {skills.map((group) => (
                    <div className="srow rv" key={group.label}>
                        <span className="slab">{group.label}</span>
                        <p className="chips">
                            {group.items.map((item) => (
                                <i key={item.name}>
                                    {item.icon && (
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d={item.icon} />
                                        </svg>
                                    )}
                                    {item.name}
                                </i>
                            ))}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

function PaperCard({ paper }: { paper: Paper }) {
    const [open, setOpen] = useState(false);
    const url = `https://doi.org/${paper.doi}`;

    return (
        <article className="exp rv" data-open={open ? "" : undefined}>
            <span className="node">{paper.initials}</span>
            <div className="card">
                <div className="card-head">
                    <div>
                        <h3>
                            <a href={url}>{paper.title}</a>
                        </h3>
                        <p className="org">{paper.venue}</p>
                    </div>
                    <div className="meta">
                        <span>{paper.year}</span>
                        <span>{paper.note}</span>
                    </div>
                </div>

                <p className="sum">{paper.summary}</p>

                {paper.thumb && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="paper-thumb" src={paper.thumb} alt="" />
                )}

                <button className="more" type="button" onClick={() => setOpen((v) => !v)}>
                    {open ? "See Less " : "See More "}
                    <span>⌄</span>
                </button>

                <div className="detail">
                    <h4>Authors</h4>
                    <p>{withEmphasis(paper.authors)}</p>

                    <h4>About</h4>
                    <p>{paper.about}</p>

                    <h4>Reference</h4>
                    <p>
                        {paper.pages ? `Pages ${paper.pages}. ` : ""}
                        DOI <a href={url}>{paper.doi}</a>
                    </p>
                </div>
            </div>
        </article>
    );
}

"use client";
import { useState } from "react";
import { roles, education } from "../data/experience";
import { SectionHeading, SubHeading } from "./section-heading";
import { withEmphasis } from "@/lib/utils";

export default function Experience() {
    return (
        <section className="band" id="experience">
            <SectionHeading>experience</SectionHeading>

            <div className="rail">
                {roles.map((role) => (
                    <RoleCard key={role.title + role.org} role={role} />
                ))}
            </div>

            <SubHeading id="education">education</SubHeading>

            <div className="edu">
                {education.map((d) => (
                    <div className="erow rv" key={d.school + d.award}>
                        <span className="ewhen">{d.dates}</span>
                        <p className="ebox">
                            <b>{d.school}</b>
                            <em>
                                {"//"}
                                {d.award}
                            </em>
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

function RoleCard({ role }: { role: (typeof roles)[number] }) {
    const [open, setOpen] = useState(false);

    return (
        <article className="exp rv" data-open={open ? "" : undefined}>
            <span className="node">{role.initials}</span>
            <div className="card">
                <div className="card-head">
                    <div>
                        <h3>{role.title}</h3>
                        <p className="org">{role.org}</p>
                    </div>
                    <div className="meta">
                        <span>{role.dates}</span>
                        <span>{role.where}</span>
                    </div>
                </div>

                <p className="sum">{role.summary}</p>

                <button className="more" type="button" onClick={() => setOpen((v) => !v)}>
                    {open ? "See Less " : "See More "}
                    <span>⌄</span>
                </button>

                <div className="detail">
                    <h4>About</h4>
                    <p>{role.about}</p>

                    <h4>Main responsibilities</h4>
                    <ul>
                        {role.bullets.map((b, i) => (
                            <li key={i}>{withEmphasis(b)}</li>
                        ))}
                    </ul>

                    <h4>Technology stack</h4>
                    <div className="groups">
                        {role.stack.map((g) => (
                            <div key={g.label}>
                                <span className="glab">{g.label}</span>
                                <p className="chips">
                                    {g.items.map((item) => (
                                        <i key={item}>{item}</i>
                                    ))}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    );
}

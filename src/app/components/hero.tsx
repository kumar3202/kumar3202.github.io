import Image from "next/image";

const TAGLINE = ["i", "write", "software,", "\n", "that", "keeps", "small", "promises."];

/** The tagline arrives word by word, then the about block follows it down the column. */
export default function Hero() {
    let word = 0;

    return (
        <div className="top" id="home" style={{ scrollMarginTop: "5rem" }}>
            <div className="hero-row">
                <div className="hero-text">
                    <blockquote className="tagline">
                        {TAGLINE.map((w, i) =>
                            w === "\n" ? (
                                <br key={i} />
                            ) : (
                                <span
                                    className="w"
                                    key={i}
                                    style={{ ["--d" as string]: `${(0.06 + word++ * 0.07).toFixed(2)}s` }}
                                >
                                    {w}{" "}
                                </span>
                            ),
                        )}
                        <span
                            className="caret"
                            style={{ ["--d" as string]: `${(0.06 + word * 0.07).toFixed(2)}s` }}
                            aria-hidden="true"
                        />
                    </blockquote>

                    <section className="now" id="about">
                        <h2 className="hd rise" style={{ ["--d" as string]: ".62s" }}>
                            <span className="mk">
                                <b className="sl">/</b>
                                <b className="ar">-&gt;</b>
                            </span>
                            about
                        </h2>

                        <p className="rise" style={{ ["--d" as string]: ".70s" }}>
                            Finishing a master&apos;s in computer science at{" "}
                            <a href="https://www.khoury.northeastern.edu/">Northeastern</a>. Just wrapped a software
                            developer co-op at Galaxy I Technologies.
                        </p>
                        <p className="rise" style={{ ["--d" as string]: ".77s" }}>
                            Before that I built the email service that invites parents across 50 to 70 school districts,
                            checked satellite imagery against soil moisture measured on the ground, and taught
                            algorithms to 60 graduate students.
                        </p>
                        <p className="rise" style={{ ["--d" as string]: ".84s" }}>
                            Looking for software developer roles.
                        </p>

                        <p className="links rise" style={{ ["--d" as string]: ".94s" }}>
                            <a href="mailto:padari.k@northeastern.edu">email</a>
                            <span> / </span>
                            <a href="/resume.pdf">resume</a>
                            <span> / </span>
                            <a href="https://github.com/kumar3202">github</a>
                            <span> / </span>
                            <a href="https://linkedin.com/in/kumarpadari">linkedin</a>
                            <span> / </span>
                            <a href="https://orcid.org/0009-0000-7410-4142">orcid</a>
                        </p>
                    </section>
                </div>

                <Image
                    className="pfp rise"
                    style={{ ["--d" as string]: ".40s" }}
                    src="/images/pfp.jpg"
                    alt="Kumar"
                    width={440}
                    height={440}
                    priority
                />
            </div>
        </div>
    );
}

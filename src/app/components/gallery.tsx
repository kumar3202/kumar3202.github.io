import { SectionHeading } from "./section-heading";

export default function Gallery() {
    return (
        <section className="band" id="gallery">
            <SectionHeading>gallery</SectionHeading>
            <blockquote className="tagline gal">
                beauty in the mundane. <span className="caret" aria-hidden="true" />
            </blockquote>
        </section>
    );
}

"use client";
import TopNav from "./components/top-nav";
import Hero from "./components/hero";
import Experience from "./components/experience";
import ProjectShelf from "./components/project-shelf";
import Research from "./components/research";
import Gallery from "./components/gallery";
import { useSectionSpy } from "@/lib/use-section-spy";
import { useReveal } from "@/lib/use-reveal";

export default function Home() {
    useSectionSpy();
    useReveal();

    return (
        <>
            <TopNav />
            <div id="scroll">
                <div className="sheet">
                    <Hero />
                    <Experience />
                    <ProjectShelf />
                    <Research />
                    <Gallery />
                    <footer>
                        <span>Boston, MA</span>
                        <span />
                    </footer>
                </div>
            </div>
        </>
    );
}

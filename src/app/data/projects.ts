export type Project = {
    /** URL segment for the project's own page. */
    slug: string;
    name: string;
    /** One lowercase line, shown on the card. */
    description: string;
    tech: string[];
    /** Omit either link to leave it off the card. */
    source?: string;
    live?: string;
    /** Card thumbnail. Empty string renders the placeholder frame. */
    thumb: string;
    /** A project with a write-up; without this the card links straight out. */
    page?: {
        tagline: string;
        /** The paragraph under the title, so the page doesn't repeat the card. */
        intro: string;
        /** Wide image across the top. Empty string renders the placeholder. */
        cover: string;
        /** The lead shot under the intro. */
        hero: string;
        sections: Section[];
        facts: { label: string; value: string }[];
    };
};

/** A heading plus prose, and either one shot or a pair side by side. */
export type Section = {
    /** Becomes the id, so the in-page nav can target it. */
    id: string;
    heading: string;
    text: string;
    shots?: Shot[];
};

/** A captioned still. `lead` is the bold phrase before the caption. */
export type Shot = {
    src: string;
    alt: string;
    lead: string;
    caption: string;
};

export const projects: Project[] = [
    {
        slug: "no-code-ai-workflow",
        name: "no code ai workflow",
        description: "build llm pipelines by connecting nodes on a canvas",
        tech: ["React Flow", "FastAPI", "ChromaDB", "Postgres"],
        source: "https://github.com/kumar3202/NO_CODE_AI_WORKFLOW",
        live: "https://no-code-ai-workflow-chi.vercel.app/",
        thumb: "/images/projects/workflow.png",
        page: {
            tagline: "build llm pipelines by connecting nodes on a canvas.",
            intro: "A visual builder for language model pipelines. You drag nodes onto a canvas, connect them, and the backend walks the resulting graph and runs it. Nothing is hardcoded: the shape of the pipeline is whatever you draw, and you bring your own API keys so nothing is billed to the app.",
            cover: "/images/projects/workflow.png",
            hero: "/images/projects/workflow.png",
            sections: [
                {
                    id: "canvas",
                    heading: "the canvas",
                    text: "The front end is React Flow. Each node is a step, an input, a retrieval, a model call, an output, and the edges are the order they run in. Dragging a connection changes the pipeline immediately, with no config file in between.",
                    shots: [
                        {
                            src: "/images/projects/workflow.png",
                            alt: "The canvas with several nodes connected",
                            lead: "Composing a pipeline.",
                            caption: "Nodes connect in any order, and the graph is the program.",
                        },
                        {
                            src: "",
                            alt: "A node's settings panel",
                            lead: "Choosing a model.",
                            caption: "OpenAI or Gemini, with your own key.",
                        },
                    ],
                },
                {
                    id: "running",
                    heading: "running the graph",
                    text: "FastAPI receives the graph, resolves it into an execution order, and runs each node in turn. Retrieval nodes query ChromaDB for context, model nodes call the chosen provider, and the result of each step is passed to the next.",
                    shots: [
                        {
                            src: "",
                            alt: "A pipeline mid-run",
                            lead: "The backend walks the graph.",
                            caption: "Each node's output becomes the next node's input.",
                        },
                    ],
                },
                {
                    id: "keeping",
                    heading: "keeping the work",
                    text: "Pipelines and chat history are stored in Postgres, so a graph you build is still there when you come back, and you can see what a previous run produced rather than rebuilding it from memory.",
                },
            ],
            facts: [
                { label: "Role", value: "Sole developer" },
                { label: "Stack", value: "React Flow, FastAPI, ChromaDB, Postgres" },
                { label: "Deployed", value: "Vercel and Render" },
            ],
        },
    },
    {
        slug: "ats-scanner",
        name: "ats scanner",
        description: "scores a resume against a job description, and keeps the history",
        tech: ["FastAPI", "PyMuPDF", "Gemini", "Postgres"],
        source: "https://github.com/kumar3202/AI-ATS-Scanner",
        live: "https://ai-ats-scanner.vercel.app/",
        thumb: "/images/projects/ats.png",
        page: {
            tagline: "scores a resume against a job description, and keeps the history.",
            intro: "Applicant tracking systems rank a resume before a person ever reads it, and you cannot see the score. This gives you one. Paste a job description, upload a resume, and it returns a compatibility score out of 100 with the reasoning behind it. Every run is kept, so you can tell whether an edit actually helped or just felt better.",
            cover: "/images/projects/ats.png",
            hero: "/images/projects/ats.png",
            sections: [
                {
                    id: "reading",
                    heading: "reading the resume",
                    text: "PyMuPDF parses the uploaded PDF into plain text, preserving the order a parser would see rather than the order the layout suggests. That matters: a two-column resume often reads correctly to a human and badly to a machine, and this shows you the machine's version.",
                    shots: [
                        {
                            src: "/images/projects/ats.png",
                            alt: "The upload screen",
                            lead: "Upload and paste.",
                            caption: "A resume PDF and the job description it is being measured against.",
                        },
                        {
                            src: "",
                            alt: "Extracted text from the resume",
                            lead: "What the parser sees.",
                            caption: "The extracted text, before any scoring happens.",
                        },
                    ],
                },
                {
                    id: "scoring",
                    heading: "scoring",
                    text: "Both texts go to the model in a structured prompt that asks for a score out of 100 and the reasons for it, rather than a free-form opinion. The response is parsed and stored, so the number means the same thing between runs instead of drifting with the phrasing.",
                    shots: [
                        {
                            src: "",
                            alt: "The score breakdown",
                            lead: "A score with its reasoning.",
                            caption: "What matched, what was missing, and where the gap is.",
                        },
                    ],
                },
                {
                    id: "change",
                    heading: "seeing the change",
                    text: "Scores are written to Postgres against the job description they were measured against. Re-run the same pairing after an edit and the history shows whether the change moved the number, which is the part a one-off score cannot tell you.",
                },
            ],
            facts: [
                { label: "Role", value: "Sole developer" },
                { label: "Stack", value: "FastAPI, PyMuPDF, Gemini, Postgres" },
                { label: "Deployed", value: "Vercel" },
            ],
        },
    },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

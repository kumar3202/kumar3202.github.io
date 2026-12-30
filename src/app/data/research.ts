export type Paper = {
    /** Two characters for the timeline marker. */
    initials: string;
    title: string;
    venue: string;
    year: string;
    /** Publisher, access, or the kind of paper. */
    note: string;
    summary: string;
    /** In order, with your own name wrapped in `**`. */
    authors: string;
    about: string;
    doi: string;
    /** Anything else for the citation, e.g. page numbers. */
    pages?: string;
    thumb: string;
};

export const papers: Paper[] = [
    {
        initials: "AI",
        title: "Artificial intelligence in drug discovery",
        venue: "Artificial Intelligence in the Life Sciences",
        year: "2026",
        note: "Elsevier · open access",
        summary: "Integrating data, models, and mechanisms for next-generation therapeutics.",
        authors: "Korutla, Garg, Pol, Shivandi, Gnanam, **Padari**, Amal",
        about: "A review of how machine learning is applied across the drug discovery pipeline, from target identification and molecular property prediction through to clinical trial design, and where the mechanistic understanding still has to come from the biology rather than the model.",
        doi: "10.1016/j.ailsci.2026.100183",
        thumb: "/images/papers/drug.png",
    },
    {
        initials: "5G",
        title: "5G and IoT integration",
        venue: "HIS 2023 · Springer LNNS 1225",
        year: "2023",
        note: "Conference paper",
        summary: "Assessing the technological and security impacts of 5G-enabled IoT networks.",
        authors: "Kumar, Prasad, **Padari**, Devi Sree, Aswini, Reddy Madhavi",
        about: "Presented at the 19th International Conference on Information Assurance and Security. Covers the security vulnerabilities that 5G introduces to IoT deployments, the mitigations available, and the performance trade-offs each one carries.",
        doi: "10.1007/978-3-031-78928-1_38",
        pages: "387–396",
        thumb: "/images/papers/5g.png",
    },
];

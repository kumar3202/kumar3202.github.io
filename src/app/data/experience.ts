export type Role = {
    /** Two letters for the timeline marker. */
    initials: string;
    title: string;
    org: string;
    dates: string;
    where: string;
    /** The line shown while the card is collapsed. */
    summary: string;
    about: string;
    /** `**text**` renders bright, for the outcome in each line. */
    bullets: string[];
    stack: { label: string; items: string[] }[];
};

export const roles: Role[] = [
    {
        initials: "GI",
        title: "Software Developer Intern",
        org: "Galaxy I Technologies",
        dates: "Sep 2026 — Dec 2026",
        where: "Remote (Boston, MA)",
        summary:
            "Four month co-op building and maintaining product features, working through code review and release cycles.",
        about: "An IT services company delivering software and staffing to enterprise clients.",
        bullets: ["Placeholder. Replace with what you shipped, one outcome per line."],
        stack: [
            { label: "Backend", items: ["Python", "REST"] },
            { label: "Tools", items: ["Git"] },
        ],
    },
    {
        initials: "UG",
        title: "Software Engineer",
        org: "UniteGPS · client project",
        dates: "Jan 2026 — May 2026",
        where: "Remote (Northeastern)",
        summary:
            "Built the transactional email service that sends parent invitations across a platform serving 50 to 70 school districts.",
        about: "A school transportation platform used by districts to manage routing and parent communication.",
        bullets: [
            "Built a transactional email service in Python on the Brevo REST API, automating parent invitation delivery for **50 to 70 school districts**.",
            "Implemented per-district domain white-labeling, configuring SPF and DKIM records so **each school sends from its own authenticated domain**.",
            "Built and tested six REST endpoints for delivery, logging and analytics, queued through Celery and Redis.",
            "Validated 150 test invitations at **100 percent delivery accuracy**, with open and bounce tracking.",
        ],
        stack: [
            { label: "Backend", items: ["Django", "Celery", "Redis"] },
            { label: "Data", items: ["MySQL"] },
            { label: "Integrations", items: ["Brevo API", "SPF / DKIM"] },
        ],
    },
    {
        initials: "AS",
        title: "Data Analyst",
        org: "Aperture Space · client project",
        dates: "Jan 2026 — May 2026",
        where: "Remote (Northeastern)",
        summary:
            "Checked satellite imagery against soil moisture measured on the ground, across two years of Oklahoma Mesonet data.",
        about: "A geospatial company working on earth observation data products.",
        bullets: [
            "Streamed Landsat 8 and 9 imagery from S3 through the STAC API with rasterio windowed reads, computing NDMI over a 3×3 pixel window per station **without downloading full scenes**.",
            "Parsed two years of hourly data across **120 Mesonet stations** into one dataset, with cloud masking, weekly aggregation and a Makefile-driven run.",
            "Built a Plotly Dash dashboard validating NDMI against ground truth with expanding Pearson correlation, which **surfaced a weak seasonal relationship**.",
        ],
        stack: [
            { label: "Geospatial", items: ["rasterio", "pystac", "STAC API"] },
            { label: "Data", items: ["Pandas", "NumPy"] },
            { label: "Visualisation", items: ["Plotly Dash", "Matplotlib"] },
            { label: "Cloud", items: ["AWS S3"] },
        ],
    },
    {
        initials: "NU",
        title: "Graduate Teaching Assistant, CS 5800",
        org: "Khoury College of Computer Sciences",
        dates: "Sep 2025 — May 2026",
        where: "On-site (Boston, MA)",
        summary: "Algorithms. Office hours and review sessions for 60+ graduate students across three sections.",
        about: "Northeastern's college of computer sciences. CS 5800 is the graduate algorithms course.",
        bullets: [
            "Guided **60+ graduate students across three sections** through office hours and review sessions on core algorithms and data structures.",
            "Graded proofs and algorithm design problems, with feedback aimed at the reasoning rather than the answer.",
        ],
        stack: [{ label: "Subjects", items: ["Algorithms", "Data structures", "Proofs"] }],
    },
];

export type Degree = { dates: string; school: string; award: string };

export const education: Degree[] = [
    { dates: "sep 2025 — may 2027", school: "Northeastern University", award: "MS Computer Science" },
    { dates: "2021 — 2024", school: "Sree Vidyanikethan Engineering College", award: "BTech Computer Science" },
    {
        dates: "2018 — 2021",
        school: "Sree Vidyanikethan Engineering College",
        award: "Diploma, Computer Engineering",
    },
];

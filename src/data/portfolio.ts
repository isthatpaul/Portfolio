export type ProjectCategory =
  | "ML & Forecasting"
  | "NLP & Classification"
  | "Computer Architecture"
  | "Systems & Assembly"
  | "Distributed Systems"
  | "Web Application";

export type IconName =
  | "brain"
  | "camera"
  | "chart"
  | "cpu"
  | "file-search"
  | "file-text"
  | "gauge"
  | "database"
  | "route"
  | "terminal"
  | "timer"
  | "briefcase"
  | "users"
  | "calendar"
  | "graduation-cap"
  | "mail";

export interface Project {
  id: string;
  title: string;
  context: string;
  category: ProjectCategory;
  summary: string;
  details: string;
  icon: IconName;
  tags: string[];
  outcomes: string[];
  previewImage?: {
    src: string;
    alt: string;
    caption: string;
  };
  liveUrl?: string;
  liveLabel?: string;
  demoUrl?: string;
  reportUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  date?: string;
  location: string;
  summary: string;
  impact: string[];
  tags: string[];
  icon: IconName;
  current?: boolean;
}

export type LifeMomentCategory = "Campus" | "Out & About" | "Sports" | "Tech Events";

export interface LifeMoment {
  id: string;
  imageUrl: string;
  caption: string;
  category: LifeMomentCategory;
}

const staticBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export function sitePath(path: string) {
  return `${staticBasePath}${path}`;
}

function assetPath(path: string) {
  return sitePath(path);
}

export const portfolioData = {
  profile: {
    name: "Paul Martin Ryan Alipio Crisologo",
    shortName: "Paul Crisologo",
    monogram: "PR",
    role: "CS Undergraduate",
    location: "Manila, Philippines",
    education: "De La Salle University '28",
    degree: "Computer Science · Software Technology",
    greeting: "Hi, I'm Paul — CS @ DLSU",
  },
  personal: {
    avatarUrl: assetPath("/assets/profile/avatar.jpg"),
    aboutPhotoUrl: assetPath("/assets/profile/about.jpg"),
  },
  resumePath: assetPath("/assets/resume/resume.pdf"),
  links: {
    linkedin: "https://www.linkedin.com/in/paul-martin-ryan-crisologo",
    github: "https://github.com/isthatpaul",
    email: "paulryan0613@gmail.com",
  },
  topNavigation: [
    { label: "Work", href: "/", icon: "briefcase" as IconName },
    { label: "Experience", href: "/#experience", icon: "calendar" as IconName },
    { label: "About", href: "/about", icon: "users" as IconName },
    { label: "Life and all", href: "/life", icon: "camera" as IconName },
  ],
  navigationCta: "Let's talk",
  editorialFooter: {
    headline: {
      lineOne: "Got a problem",
      lineTwo: "worth solving?",
    },
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    metadata: "Paul Crisologo · CS Software Technology, DLSU '28 · Manila",
    backToTop: "Back to top ↑",
  },
  about: {
    headline: "A little about me.",
    paragraphs: [
      "I’m Paul, a Computer Science undergraduate majoring in Software Technology at De La Salle University (Class of 2028). I like taking systems apart to understand how they work, then writing software that puts those pieces to practical use.",
      "Most of my coursework and independent projects sit across machine learning, natural language processing, and data-driven software: probabilistic forecasting models and Monte Carlo simulators in Python, TF-IDF and sentiment text-classification pipelines, and interactive Streamlit dashboards.",
      "Outside class, I work with the Data and Research committee at DLSU Data Science Society, help coordinate DLSU Tech Summit, and serve as a Junior Officer in La Salle Computer Society.",
      "I’m looking for software engineering, data, or machine learning internships where I can ship production code and learn from strong engineering teams.",
    ],
    resumeLabel: "Resume",
    beyondScreen: {
      title: "Beyond the screen.",
      ctaLabel: "Explore life and all",
      intro: "When I’m away from code and datasets, you’ll usually find me:",
      interests: [
        "Listening to music and putting together new playlists",
        "Trying out food spots around Manila",
        "Playing competitive recreational pickleball",
        "Catching up with friends outside campus",
        "Following Formula 1 race telemetry and weekend strategy",
      ],
    },
  },
  hero: {
    headline: {
      lineOne: "Software built on",
      lineTwo: "data, models, and clean systems.",
    },
    intro: "Computer Science undergraduate at DLSU ('28) building predictive ML pipelines, NLP classifiers, and interactive data applications in Python.",
    primaryAction: "Explore my projects",
    focusHeading: "Technical focus",
    focusAreas: [
      {
        title: "Predictive Modeling & Simulation",
        stack: "Python · scikit-learn · Bayesian Elo · Monte Carlo",
        detail: "Chronologically validated F1 season and Grand Prix forecasting engines with interactive Streamlit dashboards.",
      },
      {
        title: "Natural Language Processing",
        stack: "Python · NLTK · TF-IDF · VADER",
        detail: "Text preprocessing, misinformation classification across 44k+ news articles, and sentiment-bias scoring.",
      },
      {
        title: "Data Pipelines & Evaluation",
        stack: "Pandas · NumPy · SciPy · Plotly",
        detail: "Leak-free feature engineering, out-of-time backtesting, SMOTE balancing, and model diagnostics.",
      },
    ],
  },
  sectionCopy: {
    projects: {
      title: "Projects",
      description: "Selected projects spanning ML forecasting, NLP classification, cache architecture, x86-64 assembly, distributed databases, and web apps.",
      inspectAction: "Overview & details",
      walkthroughNote: "Public repository and report links aren't posted for this project yet. Browse other code on GitHub or reach out for a technical walkthrough.",
      githubAction: "View GitHub profile",
      requestAction: "Request walkthrough",
    },
    experience: {
      title: "Experience",
      description: "Student technical leadership across data science, campus tech events, and computing organizations at De La Salle University.",
    },
  },
  life: {
    title: "Life and all",
    galleryHeadline: "Between commits, courts, and campus.",
    gallerySubtitle: "Photos from research showcases, campus tech events, pickleball courts, and time around Manila.",
    previewLabel: "Open photo preview",
    closePreviewLabel: "Close photo preview",
  },
  lifeMoments: [
    {
      id: "poster-showcase",
      imageUrl: assetPath("/assets/life/poster-showcase.jpg"),
      caption: "LRT & MRT Delay App research poster showcase",
      category: "Campus",
    },
    {
      id: "concert-night",
      imageUrl: assetPath("/assets/life/concert-night.jpg"),
      caption: "Arena lights & live music break",
      category: "Out & About",
    },
    {
      id: "campus-friends",
      imageUrl: assetPath("/assets/life/campus-friends.jpg"),
      caption: "Between classes with friends",
      category: "Campus",
    },
    {
      id: "pickleball-court",
      imageUrl: assetPath("/assets/life/pickleball-court.jpg"),
      caption: "Weekend rallies on the pickleball court",
      category: "Sports",
    },
    {
      id: "retreat-day",
      imageUrl: assetPath("/assets/life/retreat-day.jpg"),
      caption: "Quiet morning architecture & retreat day",
      category: "Out & About",
    },
    {
      id: "shopee-roadshow",
      imageUrl: assetPath("/assets/life/shopee-roadshow.jpg"),
      caption: "Shopee Graduate Development Program campus roadshow",
      category: "Tech Events",
    },
    {
      id: "campus-fit",
      imageUrl: assetPath("/assets/life/campus-fit.jpg"),
      caption: "Mid-week campus routine",
      category: "Campus",
    },
  ] satisfies LifeMoment[],
  projects: [
    {
      id: "f1-predictor-lab",
      title: "F1 Predictor Lab",
      context: "Independent ML & Streamlit app",
      category: "ML & Forecasting",
      summary: "Formula 1 forecasting engine and interactive Streamlit dashboard separating driver skill from car pace with a Bayesian Elo model and Monte Carlo simulation.",
      details: "Trained on 2018–2026 Grand Prix, Sprint, and Qualifying data (3,964 entries) using a teammate-adjusted Bayesian Elo engine and Monte Carlo simulations across 6 interactive Streamlit views — including 2027 championship forecasts, single-weekend race prediction, a round-by-round 2026 backtest, driver-vs-car quadrants, and a live what-if simulator.",
      icon: "gauge",
      tags: ["Python", "scikit-learn", "Streamlit", "Monte Carlo"],
      outcomes: [
        "Out-of-time validation (2021–2026): 2.65 pos MAE post-qualifying, 56.9% exact winner, 89.8% Top 3",
        "Season forecast model: 32.8 pts MAE (R² = 0.872), 0.909 Spearman, 4/6 champions picked",
        "6-view live Streamlit dashboard with 2,000–10,000-run Monte Carlo what-if simulation",
      ],
      liveUrl: "https://pauls-f1-lab.streamlit.app",
      liveLabel: "Live dashboard",
      repoUrl: "https://github.com/isthatpaul/F1",
    },
    {
      id: "fake-news-detector",
      title: "Fake News Detector",
      context: "Independent NLP classification pipeline",
      category: "NLP & Classification",
      summary: "NLP misinformation classification pipeline analyzing ~44,898 labeled news articles with TF-IDF vectorization, multi-model evaluation, and VADER sentiment bias analysis.",
      details: "End-to-end Jupyter pipeline over ~44,898 Kaggle Fake and Real News articles covering text cleaning (URL/HTML stripping, stopword removal, lemmatization), 10,000-feature unigram and bigram TF-IDF vectorization, comparative training across Logistic Regression, Multinomial Naive Bayes, and SMOTE-balanced classifiers, plus VADER sentiment bias scoring and feature-importance visualizations.",
      icon: "file-search",
      tags: ["Python", "scikit-learn", "NLTK", "TF-IDF"],
      outcomes: [
        "NLTK preprocessing & 10,000-feature unigram/bigram TF-IDF pipeline (~44,898 articles)",
        "Model comparison across Logistic Regression, Multinomial Naive Bayes, and SMOTE",
        "Precision, recall, F1, confusion matrices, and VADER sentiment bias analysis",
      ],
      repoUrl: "https://github.com/isthatpaul/Fake-News-Detector",
    },
    {
      id: "cache-memory-simulator",
      title: "Cache Memory Simulator",
      context: "Computer Architecture · Team project",
      category: "Computer Architecture",
      summary: "Interactive client-side simulator comparing 8-Way Block Set Associative LRU vs. MRU cache replacement policies across a 1024-block main memory.",
      details: "Built a TypeScript and React simulator modeling 8-Way Block Set Associative caches (configurable block size, cache blocks, Non-Load-Through vs. Load-Through read policies, and Tc/Tm timings) with step-by-step playback, side-by-side cache matrices, a 7-metric LRU vs. MRU performance ledger, architectural diagrams, downloadable trace logs, and Vitest unit tests.",
      icon: "cpu",
      tags: ["TypeScript", "React", "Tailwind CSS", "Vitest"],
      outcomes: [
        "Side-by-side 8-Way BSA LRU vs. MRU matrices with address bit partitioning (Tag | Set | Word)",
        "7-metric comparative ledger covering hit/miss rates, AMAT, and Load-Through vs. Non-Load-Through",
        "Step-by-step animated execution trace, architecture drawings, and Vitest simulator test suite",
      ],
      liveUrl: "https://csarch2-g9-cache-machine.vercel.app",
      liveLabel: "Live simulator",
      demoUrl: "https://www.youtube.com/watch?v=CfiriFC2TwA",
      repoUrl: "https://github.com/DaniMarsh/CSARCH2-G9-Cache-Machine",
    },
    {
      id: "car-acceleration-x64",
      title: "Car Acceleration (C & x86-64)",
      context: "LBYARCH project · C & NASM",
      category: "Systems & Assembly",
      summary: "Benchmarks a C reference implementation against a Windows x86-64 NASM scalar SSE kernel computing car acceleration across float matrices.",
      details: "Computes acceleration (m/s²) for Y × 3 single-precision float matrices (Vi, Vf, T), comparing a -O2 C implementation (auto-vectorization disabled) against hand-written Windows x86-64 NASM assembly using scalar SSE instructions (movss, divss, subss, cvtss2si), timed over 30 runs per size up to 10,000 rows.",
      icon: "terminal",
      tags: ["C", "x86-64 NASM", "Scalar SSE", "Benchmarking"],
      outcomes: [
        "100% output parity between C and x86-64 NASM across all 30 runs for Y = 10 to 10,000 rows",
        "Linear scaling averaging ~3.3 ns per car (~33.2 µs at 10,000 rows, within ~1% parity)",
        "Automated Windows x64 build script, CSV benchmark runner, and YouTube walkthrough",
      ],
      demoUrl: "https://youtu.be/NB8Ugvga-3I",
      repoUrl: "https://github.com/isthatpaul/car-acceleration-x64",
    },
    {
      id: "enlistment-ddb",
      title: "Enlistment DDB",
      context: "Distributed Databases · Team project",
      category: "Distributed Systems",
      summary: "Three-node distributed course-enlistment database with an Express API, React dashboard, cross-node replication, and log-based failure recovery.",
      details: "Splits course sections across a central MySQL node and two horizontal fragments (id < 1000 and id >= 1000) with atomic SELECT ... FOR UPDATE enlistment transactions, outbox-queued replication when fragments go offline, failover reads, and an automated log-based global failure and recovery test suite.",
      icon: "database",
      tags: ["MySQL", "Express", "React", "Distributed DB"],
      outcomes: [
        "Three-node MySQL fragmentation (Central + 2 fragments) with outbox replication & read failover",
        "Atomic enlistment & withdrawal endpoints using row-level SELECT ... FOR UPDATE locking",
        "Log-based global failure recovery and automated 3× failure-and-recovery test suite",
      ],
      repoUrl: "https://github.com/jiylu/enrollment-ddb-1",
    },
    {
      id: "lockin-app",
      title: "Lockin",
      context: "Independent React & TypeScript app",
      category: "Web Application",
      summary: "Minimalist deep-work focus cockpit combining a Pomodoro timer, pinned task list, Web Audio ambient soundscapes, and daily streak tracking.",
      details: "Built with React 19, TypeScript, and Vite as an offline-capable focus workspace featuring 25/5/15-minute Pomodoro sessions, keyboard shortcuts, task filtering and pinning, generative ambient audio (rain, fireplace, café, forest) via the Web Audio API, and localStorage persistence with automatic midnight streak resets.",
      icon: "timer",
      tags: ["TypeScript", "React", "Vite", "Web Audio API"],
      outcomes: [
        "Pomodoro focus timer with progress ring, Space/Enter shortcuts, and live tab-title countdown",
        "Task management with pinning, status filtering, and offline localStorage persistence",
        "Web Audio API ambient soundscapes and daily focus-minute streak tracker",
      ],
      liveUrl: "https://lockin-app-gold.vercel.app/",
      liveLabel: "Live app",
      repoUrl: "https://github.com/isthatpaul/lockin-app",
    },
  ] satisfies Project[],
  experience: [
    {
      id: "dlsu-data-science-society",
      organization: "DLSU Data Science Society",
      role: "Associate for Data and Research",
      date: "Oct 2026 – Present",
      location: "De La Salle University",
      summary: "Student data science organization at De La Salle University.",
      impact: [
        "Work on applied data and analytics projects within the Data and Research committee.",
        "Help run peer study sessions and student technical workshops on data workflows.",
        "Write and present clear walkthroughs of modeling and analytics concepts for student audiences.",
      ],
      tags: ["Data Science", "Research", "Community"],
      icon: "users",
      current: true,
    },
    {
      id: "dlsu-tech-summit",
      organization: "DLSU Tech Summit",
      role: "Executive",
      location: "De La Salle University",
      summary: "Student-run technology summit at De La Salle University.",
      impact: [
        "Coordinated technical program logistics, schedules, and event-facing deliverables across committees.",
        "Tracked cross-team execution from pre-event planning through summit day operations.",
      ],
      tags: ["Event Operations", "Technology", "Coordination"],
      icon: "calendar",
    },
    {
      id: "lscs-junior-officer",
      organization: "La Salle Computer Society",
      role: "Junior Officer",
      location: "De La Salle University",
      summary: "Undergraduate computing organization at De La Salle University.",
      impact: [
        "Helped organize college computing workshops, technical talks, and student activities.",
        "Handled committee logistics and event execution within a volunteer officer team.",
      ],
      tags: ["Student Leadership", "Computing", "Operations"],
      icon: "graduation-cap",
    },
  ] satisfies ExperienceItem[],
} as const;

export type PortfolioData = typeof portfolioData;

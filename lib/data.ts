export const profile = {
  name: "Shaikh Aman",
  brand: "SHAIKH_AMAN",
  role: "Fullstack Developer",
  focus: "Backend-leaning fullstack developer",
  status: "available_for_hire",
  location: "India",
  email: "amanshaikh0025@gmail.com",
  terminal: "ssh aman@remote.terminal",
  resumeUrl: "/Shaikh_Aman_Resume.pdf",
  handle: "shaikhaman01",
  github: "https://github.com/ShaikhAman01",
  linkedin: "https://www.linkedin.com/in/shaikhaman01",
  x: "https://x.com/shaikhaman01",
  heroDescription:
    "Backend-leaning fullstack developer building reliable web systems: clean APIs, production-minded data models, and fast user interfaces.",
  contactDescription:
    "Open to backend, fullstack, and product engineering roles. If you're hiring, or just want to talk through one of these systems, my inbox is open."
};

export const heroStack = ["Next.js", "React", "Node.js", "PostgreSQL"];

export const projects = [
  {
    slug: "downkeep",
    title: "DOWNKEEP",
    version: "v0.1.3",
    status: "DESKTOP_APP",
    description:
      "A desktop app for Windows and Linux that clears proven clutter from a Downloads folder, exact copies and zips already unpacked, and sorts the rest into folders. Every move can be undone, even after a crash.",
    longDescription:
      "Pure Python with no runtime dependencies, a plain HTML page served on 127.0.0.1 in its own app window, a SQLite journal for every move, and an optional hourly job through a systemd timer or Task Scheduler.",
    tags: ["PYTHON", "SQLITE", "WINDOWS", "LINUX"],
    image: "/images/downkeep.webp",
    darkImage: "/images/downkeep.webp",
    heroImage: "/images/downkeep.webp",
    heroDarkImage: "/images/downkeep.webp",
    action: "VIEW_CASE_STUDY",
    sourceUrl: "https://github.com/ShaikhAman01/downkeep",
    liveUrl: "https://downkeep.pages.dev",
    docsUrl: "",
    metrics: [
      ["TESTS", "1000+_PASSING"],
      ["CI", "3_OS"],
      ["DEPS", "ZERO"],
      ["UNDO", "CRASH_SAFE"]
    ],
    stack: [
      "CORE:PYTHON_3.12",
      "JOURNAL:SQLITE_WAL",
      "UI:HTML_CSS_JS",
      "SCHEDULE:SYSTEMD/TASK_SCHEDULER",
      "BUILD:PYINSTALLER",
      "CI:GITHUB_ACTIONS"
    ],
    about: [
      "Downloads folders fill up with copies and zips that were already unpacked, but no tool I tried showed proof before deleting anything. Downkeep only offers a file for the Trash when it can prove nothing is lost: a copy needs the same size and the same BLAKE2b hash, and a zip needs every file already unpacked and compared. Everything else is sorted into folders, with the plan shown first.",
      "Every move writes an intent row to SQLite before the disk changes, and the rename itself can never replace a file. After a crash, recovery only looks at both places and records what happened, so every file still exists exactly once and can be put back from History."
    ],
    challenges: [
      "A crash between the journal and the rename could lose track of a file; recovery compares the source and destination and records DONE, ABORTED or CONFLICT instead of guessing, and the tests kill the process at every write step.",
      "A plain rename overwrites on Linux and Windows; moves use renameat2 with RENAME_NOREPLACE and MoveFileExW without the replace flag, and never fall back to a plain rename.",
      "The hourly job must never move a file still being downloaded or trust a changed clock; it waits until a file is unchanged by its ctime, caps time between runs and never counts time twice."
    ],
    learnings: [
      "Tests and screenshots passing is not the same as working: 0.1.0 shipped a confirm screen you couldn't use, so every release now runs a full click-through first.",
      "Proof beats heuristics when the action is irreversible; show the reason for every decision.",
      "A local web page makes a good desktop UI, but the local server needs real security: a one-time code, origin checks and a strict CSP."
    ]
  },
  {
    slug: "intelliquery",
    title: "INTELLIQUERY",
    version: "v1.0.0",
    status: "AI_SQL_AGENT",
    description:
      "An AI data assistant that turns plain-English questions into validated SQL. Production-tested on PostgreSQL with more database engines in progress, it accepts only SELECT queries and returns charts plus insights based on statistics the server computes.",
    longDescription:
      "A Next.js + FastAPI platform that lets non-technical users query relational databases in plain English, built on a template-first SQL pipeline with an OpenAI-to-Gemini fallback and layered safety checks.",
    tags: ["NEXT.JS", "FASTAPI", "POSTGRESQL", "AI_PIPELINE"],
    image: "/images/intelliquery.webp",
    darkImage: "/images/intelliquery.webp",
    heroImage: "/images/intelliquery.webp",
    heroDarkImage: "/images/intelliquery.webp",
    action: "VIEW_CASE_STUDY",
    sourceUrl: "https://github.com/ShaikhAman01/Intelliquery",
    liveUrl: "https://intelliquery.shaikhaman.in",
    docsUrl: "https://app.notion.com/p/amanshaikh/PROJECT_DOCUMENTATION-39326719f3cc803ab075e9aa5d23696d",
    metrics: [
      ["DB_ENGINES", "5"],
      ["EXECUTION", "SELECT_ONLY"],
      ["SQL_GEN", "TEMPLATE+LLM"],
      ["CACHING", "TTL+LRU"]
    ],
    stack: [
      "APP:NEXT.JS",
      "API:FASTAPI",
      "DB:POSTGRESQL",
      "AUTH:BETTER_AUTH",
      "AI:OPENAI+GEMINI",
      "NLP:SPACY"
    ],
    about: [
      "IntelliQuery lets people who can't write SQL still get answers from a database. Connect PostgreSQL, MySQL, SQL Server, or CockroachDB, or start with the built-in SQLite sample. Ask something like \"top 10 customers by revenue last month\" and get validated SQL, live results, a chart, and an AI summary based on statistics the server computes.",
      "SQL for common questions comes from a deterministic template engine with no LLM call; the rest goes through a schema-aware LLM chain (OpenAI with Gemini fallback). Every query passes a SELECT-only validator, returns a capped number of rows, and is rolled back. On PostgreSQL and CockroachDB the session itself is also read-only with a statement timeout."
    ],
    challenges: [
      "Containing hallucination: prompts are grounded in the real schema, and a repair pass fixes queries that reference tables or columns that don't exist.",
      "One auth across two runtimes: Better Auth creates sessions in Next.js, and FastAPI validates the same tokens against a shared PostgreSQL.",
      "Cache correctness: refreshing a schema evicts cached SQL, failing queries evict themselves, and empty results are never cached."
    ],
    learnings: [
      "Trustworthy AI features need verification around the model, not just better prompts.",
      "Deterministic fast paths cut more cost and latency than any prompt tuning did.",
      "Layered defenses work: each check catches what the previous one misses."
    ]
  },
  {
    slug: "bulk-certificate-generator",
    title: "BULK_CERTGEN",
    version: "v1.0.0",
    status: "JOB_QUEUE",
    description:
      "A bulk PDF certificate API: submit up to 1000 recipients in one request, each validated on its own, while background workers render the PDFs from a Postgres-backed job queue.",
    longDescription:
      "FastAPI and SQLAlchemy 2 on PostgreSQL 16, with WeasyPrint rendering, workers that scale horizontally via FOR UPDATE SKIP LOCKED, and 42 tests running against a real database in CI.",
    tags: ["PYTHON", "FASTAPI", "POSTGRESQL", "DOCKER"],
    image: "/images/bulk-certgen.webp",
    darkImage: "/images/bulk-certgen.webp",
    heroImage: "/images/bulk-certgen.webp",
    heroDarkImage: "/images/bulk-certgen.webp",
    action: "VIEW_CASE_STUDY",
    sourceUrl: "https://github.com/ShaikhAman01/bulk-certificate-generator",
    docsUrl: "https://app.notion.com/p/amanshaikh/Bulk-Certificate-Generator-40a26719f3cc812fb400e739d7a9c0bb",
    metrics: [
      ["QUEUE", "SKIP_LOCKED"],
      ["TESTS", "42_PASSING"],
      ["BATCH", "1000_ROWS"],
      ["WORKERS", "HORIZONTAL"]
    ],
    stack: [
      "API:FASTAPI",
      "ORM:SQLALCHEMY_2",
      "DB:POSTGRESQL_16",
      "PDF:WEASYPRINT",
      "TESTS:PYTEST",
      "INFRA:DOCKER_COMPOSE"
    ],
    about: [
      "Rendering 1000 PDFs takes over a minute, far too long for one HTTP request. The API validates the batch, stores every recipient as its own row and answers 202 straight away, then separate worker processes generate the certificates while the client polls progress and downloads a ZIP.",
      "Postgres doubles as the queue, so there is no extra broker. Each certificate is rendered in its own transaction, so one bad row or rendering error never blocks the rest, and failed rows carry an error code that says whether a retry makes sense."
    ],
    challenges: [
      "Several workers polling the same table could claim the same certificate; FOR UPDATE SKIP LOCKED lets each worker take a disjoint batch without blocking the others.",
      "A crashed worker leaves certificates stuck in PROCESSING; a lease timeout requeues them and gives up after three attempts.",
      "Client retries could create duplicate jobs; an Idempotency-Key with a UNIQUE constraint and a request-body hash returns the original job, even when two identical requests race."
    ],
    learnings: [
      "Postgres is a perfectly good queue at this scale; reach for a broker when the numbers demand it.",
      "Partial indexes keep hot queries fast as finished rows pile up in the same table.",
      "Validate per row and store the failure reason instead of rejecting the whole batch."
    ]
  },
  {
    slug: "pixelplayground",
    title: "PIXELPLAYGROUND",
    version: "v1.0.0",
    status: "EDGE_ARCADE",
    description:
      "A full-stack browser arcade with six mini-games and a lofi chill mode, backed by Cloudflare Workers and D1. Guest-first auth and server-validated scores with per-game plausibility checks and rate limits.",
    longDescription:
      "Six single-player games with a real edge backend: Hono on Cloudflare Workers, D1 (SQLite) with Drizzle ORM, JWT auth, and Zod-validated score submission. Once loaded, every game keeps working offline.",
    tags: ["NEXT.JS", "CLOUDFLARE_WORKERS", "HONO", "D1_SQLITE"],
    image: "/images/pixelplayground.webp",
    darkImage: "/images/pixelplayground.webp",
    heroImage: "/images/pixelplayground.webp",
    heroDarkImage: "/images/pixelplayground.webp",
    action: "VIEW_CASE_STUDY",
    sourceUrl: "https://github.com/ShaikhAman01/PixelPlayground",
    liveUrl: "https://pixelplayground.shaikhaman.in",
    docsUrl: "https://app.notion.com/p/amanshaikh/TECHNICAL_DOCUMENTATION-39526719f3cc80c896f6e74a230477ab",
    metrics: [
      ["GAMES", "6"],
      ["BACKEND", "EDGE_WORKERS"],
      ["AUTH", "GUEST_FIRST"],
      ["BUNDLES", "PER_GAME"]
    ],
    stack: [
      "APP:NEXT.JS",
      "API:HONO_WORKERS",
      "DB:D1_SQLITE",
      "ORM:DRIZZLE",
      "STATE:ZUSTAND",
      "VALIDATION:ZOD"
    ],
    about: [
      "PixelPlayground looks like a cozy game site, but the engineering is underneath. There is no login wall: a guest account is created silently on first visit, and upgrading to a real account later keeps every score, stat, and streak.",
      "Scores are validated on the server. The Worker checks each submission against per-game bounds, counts wins and streaks itself instead of accepting totals, and keeps leaderboards as simple indexed queries."
    ],
    challenges: [
      "bcrypt blew through the Workers CPU budget, so password hashing moved to PBKDF2 via the WebCrypto API.",
      "One route shipped all six game bundles at once; per-game code splitting cut each game to its own ~24-44 KB chunk.",
      "A shared store caused double score submissions; fixed by resetting it on unmount and submitting only on the game engine's verdict."
    ],
    learnings: [
      "Best practice is contextual: edge constraints made bcrypt the wrong answer.",
      "Competitive values like streaks belong on the server, never trusted from the client.",
      "Fire-and-forget persistence keeps games playable even when the network isn't."
    ]
  }
];

type MoreProject = {
  title: string;
  description: string;
  tags: string[];
  sourceUrl: string;
  liveUrl?: string;
  docsUrl?: string;
};

export const moreProjects: MoreProject[] = [
  {
    title: "INSCRIBE",
    description:
      "A Medium-style blogging platform with public reading, a rich-text editor, tags, likes, comments, cursor pagination, and one-click AI post summaries, served from Cloudflare's edge.",
    tags: ["REACT", "HONO", "CLOUDFLARE", "PRISMA"],
    sourceUrl: "https://github.com/ShaikhAman01/inscribe",
    liveUrl: "https://inscribe.shaikhaman.in",
    docsUrl: "https://app.notion.com/p/amanshaikh/Inscribe-39526719f3cc80e3977ec4c2a543219f"
  },
  {
    title: "CHRONOKEY",
    description:
      "An interactive look inside two-factor codes: watch a TOTP code being built step by step, scan the QR to see your phone match it, and check the result against every RFC test value. Runs entirely in the browser.",
    tags: ["TYPESCRIPT", "REACT", "WEB_CRYPTO", "RFC_6238"],
    sourceUrl: "https://github.com/ShaikhAman01/ChronoKey",
    liveUrl: "https://chronokey.shaikhaman.in",
    docsUrl: "https://app.notion.com/p/amanshaikh/ChronoKey-40f26719f3cc81d4ab5ef744f1dc4953"
  },
  {
    title: "QUANTUM",
    description:
      "An early React and Firebase e-commerce SPA with a persistent cart, checkout and a role-gated admin dashboard, locked down by Firestore security rules.",
    tags: ["REACT", "FIREBASE", "REDUX", "TAILWIND"],
    sourceUrl: "https://github.com/ShaikhAman01/Quantum-e-commerce",
    liveUrl: "https://quantum.shaikhaman.in",
    docsUrl: "https://app.notion.com/p/amanshaikh/DOCUMENTATION-39526719f3cc80948445e0288c8da461"
  }
];

export const skills = [
  ["FRONTEND", "React"],
  ["FRAMEWORK", "Next.js"],
  ["LANGUAGE", "TypeScript"],
  ["RUNTIME", "Node.js"],
  ["DATABASE", "PostgreSQL"],
  ["ORM", "Prisma ORM"],
  ["STYLE", "Tailwind CSS"],
  ["REALTIME", "WebSockets"],
  ["CACHE", "Redis"],
  ["EDGE", "Cloudflare Workers"],
  ["TOOL", "Docker"],
  ["VCS", "Git"],
  ["LANGUAGE", "Python"],
  ["BACKEND", "FastAPI"]
];

export const history = [
  {
    role: "PRODUCT DEVELOPER INTERN",
    org: "URBANLOOP",
    date: "MAR 2025 - AUG 2025",
    body: "Helped take a ride-hailing backend from a legacy Python/Flask codebase to a production Node.js system, with both the rider and driver apps now live on the Play Store and App Store.",
    highlights: [
      "Migrated the legacy Flask backend to Node.js, Express.js, PostgreSQL, and Prisma ORM.",
      "Built core REST APIs powering the rider app, driver app, and internal admin panel, secured with JWT authentication and role-based access control.",
      "Implemented WebSocket-based real-time ride tracking and a distributed, Redis-backed OTP login flow.",
      "Shipped referral and rewards tracking, WhatsApp API notifications, and cron jobs for scheduled background tasks."
    ],
    links: [
      { label: "DRIVER_APP (ANDROID)", url: "https://play.google.com/store/apps/details?id=com.vamsi98.urbanloop_mobile" },
      { label: "USER_APP (IOS/ANDROID)", url: "https://apps.apple.com/in/app/urbanloop-get-instant-rides/id6748720148" }
    ]
  }
];

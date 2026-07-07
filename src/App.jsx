import { useState } from "react";

/* ============================================================================
   EDIT EVERYTHING BELOW THIS LINE — no need to touch the components further down
   ============================================================================ */

/* ----------------------------------------------------------------------------
   1. PROFILE — your name, headline, photo, and social links.
   Swap the photo URL for your own headshot (a square image works best;
   it is rendered as a circle). Links open in a new tab, except email.
---------------------------------------------------------------------------- */
const PROFILE = {
  name: "Jonathan Doe",
  headline: "Backend & Embedded Systems Engineer",
  photoUrl:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop",
  github: "https://github.com/yourhandle",
  linkedin: "https://linkedin.com/in/yourhandle",
  email: "you@example.com",
};

/* ----------------------------------------------------------------------------
   2. SKILLS — grouped into columns. Add/remove strings freely, or add a whole
   new category by duplicating one { category, items } block.
---------------------------------------------------------------------------- */
const SKILLS = [
  {
    category: "Languages",
    items: ["Rust", "Go", "Python", "C/C++", "TypeScript", "SQL"],
  },
  {
    category: "Backend & Cloud",
    items: [
      "AWS (EC2, Lambda, S3)",
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "Redis",
      "gRPC",
      "Terraform",
      "CI/CD (GitHub Actions)",
    ],
  },
  {
    category: "Embedded & Systems",
    items: [
      "ESP32 / STM32",
      "FreeRTOS",
      "MQTT",
      "I2C / SPI / UART",
      "Linux Kernel Modules",
      "PCB Bring-up",
    ],
  },
];

/* ----------------------------------------------------------------------------
   3. PROJECTS — displayed top-to-bottom in the order listed here.
   KEEP THE NEWEST PROJECT AT THE TOP (reverse chronological).

   To add a project: copy one { ... } block (including the trailing comma),
   paste it where it belongs chronologically, and edit the values.

   Fields:
     title       — project name (string)
     timeline    — free-form date range shown next to the title (string)
     description — bullet points; lead with technical challenges, metrics,
                   or architecture decisions (array of strings)
     stack       — visual tags; clicking one filters the project list.
                   Use consistent spelling ("Rust", not "rust") so the
                   filter groups projects correctly (array of strings)
---------------------------------------------------------------------------- */
const PROJECTS = [
  {
    title: "Fleet Telemetry Pipeline",
    timeline: "Jan 2026 – Present",
    description: [
      "Designed an ingestion pipeline handling 40k sensor messages/sec from 2,000+ field devices using MQTT and a Rust stream processor.",
      "Cut p99 ingestion latency from 800ms to 45ms by replacing a queue-per-device model with sharded consumer groups.",
      "Deployed on Kubernetes with horizontal autoscaling; infrastructure fully defined in Terraform.",
    ],
    stack: ["Rust", "Kubernetes", "MQTT", "Terraform", "PostgreSQL"],
  },
  {
    title: "ESP32 Environmental Sensor Mesh",
    timeline: "Aug 2025 – Dec 2025",
    description: [
      "Built a 30-node ESP-NOW mesh network for greenhouse monitoring with self-healing routing and OTA firmware updates.",
      "Achieved 14-month projected battery life by profiling and eliminating wake-cycle overhead (deep sleep current: 11µA).",
      "Wrote a FreeRTOS-based sensor driver layer with unified I2C/SPI abstraction, reused across 4 sensor models.",
    ],
    stack: ["ESP32", "C/C++", "FreeRTOS", "MQTT"],
  },
  {
    title: "gRPC API Gateway & Auth Service",
    timeline: "Mar 2025 – Jul 2025",
    description: [
      "Implemented a Go gateway translating REST to internal gRPC services with JWT rotation and per-route rate limiting.",
      "Sustained 12k req/sec on a single node in load tests; connection pooling reduced downstream socket churn by 90%.",
      "Containerized with multi-stage Docker builds (final image: 14MB) and wired into GitHub Actions CI/CD.",
    ],
    stack: ["Go", "gRPC", "Docker", "Redis"],
  },
  {
    title: "Serverless Image Processing Backend",
    timeline: "Oct 2024 – Feb 2025",
    description: [
      "Architected an event-driven pipeline on AWS Lambda + S3 processing 500k images/day with automatic retry and DLQ handling.",
      "Reduced per-image cost by 60% by right-sizing Lambda memory using profiling data across three image size classes.",
      "Exposed processing status via a Python FastAPI service backed by DynamoDB streams.",
    ],
    stack: ["Python", "AWS", "Docker", "Terraform"],
  },
];

/* ============================================================================
   COMPONENTS — you shouldn't need to edit anything below to add content
   ============================================================================ */

/* Inline SVG icons (Feather-style, stroke-based) so there are no dependencies. */
const Icon = {
  github: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V9h4v1.5A6 6 0 0 1 16 8z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  ),
};

function SocialLink({ href, icon, label, external }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-slate-100"
    >
      {icon}
      {label}
    </a>
  );
}

function Header() {
  return (
    <header className="flex flex-col items-center text-center">
      <img
        src={PROFILE.photoUrl}
        alt={`Portrait of ${PROFILE.name}`}
        width="112"
        height="112"
        className="h-28 w-28 rounded-full object-cover ring-2 ring-slate-700"
      />
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-100">
        {PROFILE.name}
      </h1>
      <p className="mt-1.5 text-base text-slate-400">{PROFILE.headline}</p>
      <nav className="mt-4 flex items-center gap-5" aria-label="Social links">
        <SocialLink href={PROFILE.github} icon={Icon.github} label="GitHub" external />
        <SocialLink href={PROFILE.linkedin} icon={Icon.linkedin} label="LinkedIn" external />
        <SocialLink href={`mailto:${PROFILE.email}`} icon={Icon.email} label="Email" />
      </nav>
    </header>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
      {children}
    </h2>
  );
}

function Skills() {
  return (
    <section aria-labelledby="skills-heading">
      <SectionTitle>
        <span id="skills-heading">Skills</span>
      </SectionTitle>
      <div className="mt-5 grid gap-8 sm:grid-cols-3">
        {SKILLS.map((group) => (
          <div key={group.category}>
            <h3 className="text-sm font-medium text-slate-200">
              {group.category}
            </h3>
            <ul className="mt-3 space-y-1.5">
              {group.items.map((skill) => (
                <li key={skill} className="text-sm leading-relaxed text-slate-400">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function StackTag({ tag, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      title={active ? "Clear this filter" : `Show only ${tag} projects`}
      className={
        "rounded-md border px-2 py-0.5 text-xs font-medium transition-colors " +
        (active
          ? "border-sky-400/60 bg-sky-400/10 text-sky-300"
          : "border-slate-700 bg-slate-800/60 text-slate-300 hover:border-slate-500 hover:text-slate-100")
      }
    >
      {tag}
    </button>
  );
}

function ProjectCard({ project, activeTag, onTagClick }) {
  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold text-slate-100">{project.title}</h3>
        <p className="text-sm tabular-nums text-slate-500">{project.timeline}</p>
      </div>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-slate-600">
        {project.description.map((line, i) => (
          <li key={i} className="text-sm leading-relaxed text-slate-300">
            {line}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tag) => (
          <StackTag
            key={tag}
            tag={tag}
            active={tag === activeTag}
            onClick={() => onTagClick(tag)}
          />
        ))}
      </div>
    </article>
  );
}

function Projects() {
  const [activeTag, setActiveTag] = useState(null);

  // Clicking the already-active tag toggles the filter off.
  const handleTagClick = (tag) => setActiveTag(tag === activeTag ? null : tag);

  const visible = activeTag
    ? PROJECTS.filter((p) => p.stack.includes(activeTag))
    : PROJECTS;

  return (
    <section aria-labelledby="projects-heading">
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-3">
        <SectionTitle>
          <span id="projects-heading">Projects</span>
        </SectionTitle>
        {activeTag && (
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span>
              Filtering by{" "}
              <span className="font-medium text-sky-300">{activeTag}</span>
            </span>
            <button
              type="button"
              onClick={() => setActiveTag(null)}
              className="rounded-md border border-slate-700 px-2 py-0.5 text-xs text-slate-300 transition-colors hover:border-slate-500 hover:text-slate-100"
            >
              Clear filter
            </button>
          </div>
        )}
      </div>
      <div className="mt-5 space-y-5">
        {visible.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            activeTag={activeTag}
            onTagClick={handleTagClick}
          />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 antialiased">
      <main className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <Header />
        <div className="mt-16 space-y-16">
          <Skills />
          <Projects />
        </div>
        <footer className="mt-20 border-t border-slate-800 pt-6 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} {PROFILE.name}
        </footer>
      </main>
    </div>
  );
}

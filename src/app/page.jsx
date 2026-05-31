import { ThemeToggle } from "../components/theme-toggle";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" }
];

const researchInterests = [
  "AI",
  "Human Factors",
  "Autonomous Driving",
  "Brain Signal Analysis"
];

const projects = [
  {
    name: "Shukatsu Mail Copilot",
    category: "Applied AI Workflow",
    description:
      "A support system for managing job-hunting communication, structured extraction, and workflow automation."
  },
  {
    name: "EEG Motor Imagery Classification",
    category: "Brain Signal Analysis",
    description:
      "A research-focused pipeline for decoding motor imagery from EEG signals with reliable preprocessing and model evaluation."
  },
  {
    name: "Audio Transcription Pipeline",
    category: "Speech and Automation",
    description:
      "An end-to-end transcription workflow for turning recorded audio into structured, searchable text artifacts."
  }
];

const researchAreas = [
  {
    title: "Human-Centered AI",
    description:
      "Designing intelligent systems that remain useful, trustworthy, and legible to the people who depend on them."
  },
  {
    title: "Autonomous Mobility",
    description:
      "Exploring how perception, safety, and human factors shape next-generation driving and assistive technologies."
  },
  {
    title: "Brain Signal Understanding",
    description:
      "Using signal processing and machine learning to interpret neural activity for interaction and cognition research."
  }
];

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path
        d="M7 17 17 7M8 7h9v9"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
        {description}
      </p>
    </div>
  );
}

function InterestPill({ label }) {
  return (
    <span className="rounded-full border border-border/70 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur dark:bg-white/5 dark:text-slate-200">
      {label}
    </span>
  );
}

export default function HomePage() {
  return (
    <main className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-mesh" />
      <div className="pointer-events-none absolute inset-x-0 top-[-12rem] -z-10 h-[32rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.72),transparent_55%)] dark:bg-[radial-gradient(circle_at_top,rgba(86,121,255,0.14),transparent_50%)]" />

      <header className="sticky top-0 z-40 border-b border-border/50 bg-surface/75 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <div className="flex items-center justify-between gap-6">
            <a href="#top" className="text-sm font-semibold tracking-[0.2em] text-text">
              XIMIAN MENG
            </a>
            <div className="flex items-center gap-3">
              <nav className="hidden items-center gap-6 md:flex">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-sm text-muted transition hover:text-text"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <ThemeToggle />
            </div>
          </div>
          <nav className="mt-3 flex gap-4 overflow-x-auto pb-1 md:hidden">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm text-muted transition hover:text-text"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="top" className="mx-auto max-w-6xl px-6 pb-16 pt-12 sm:pb-24 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="inline-flex items-center rounded-full border border-border/70 bg-panel/80 px-4 py-2 text-sm text-muted shadow-panel backdrop-blur">
              Graduate Student at Kyushu University
            </div>
            <h1 className="mt-8 max-w-4xl text-5xl font-semibold tracking-tight text-text sm:text-6xl lg:text-7xl">
              Building thoughtful AI systems for people, mobility, and brain-inspired interfaces.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
              I’m Ximian Meng, a graduate student exploring AI through human factors,
              autonomous driving, and brain signal analysis.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-text px-6 py-3 text-sm font-semibold text-surface transition hover:opacity-90"
              >
                View Projects
                <ArrowUpRightIcon />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-border/70 bg-panel/85 px-6 py-3 text-sm font-semibold text-text shadow-panel backdrop-blur transition hover:border-accent/30 hover:bg-white/90 dark:hover:bg-white/10"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <article className="rounded-[2rem] border border-border/70 bg-panel/85 p-6 shadow-glow backdrop-blur">
              <p className="text-sm text-muted">Research Focus</p>
              <p className="mt-3 text-2xl font-semibold text-text">
                Human-centered intelligence for real-world systems
              </p>
            </article>
            <article className="rounded-[2rem] border border-border/70 bg-panel/70 p-6 shadow-panel backdrop-blur">
              <p className="text-sm text-muted">Current Themes</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {researchInterests.map((interest) => (
                  <InterestPill key={interest} label={interest} />
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <div id="content" className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 sm:gap-32 sm:pb-32">
        <section id="about" className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="About Me"
            title="A research profile centered on intelligent systems and human experience."
            description="My work sits at the intersection of machine intelligence, human behavior, and complex sensing environments. I’m especially interested in how AI can support safer mobility, richer interaction, and more meaningful interpretation of biological signals."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <article className="rounded-[1.75rem] border border-border/70 bg-panel/80 p-6 shadow-panel backdrop-blur">
              <p className="text-sm text-muted">Role</p>
              <p className="mt-3 text-xl font-semibold text-text">Graduate Student</p>
            </article>
            <article className="rounded-[1.75rem] border border-border/70 bg-panel/80 p-6 shadow-panel backdrop-blur">
              <p className="text-sm text-muted">Institution</p>
              <p className="mt-3 text-xl font-semibold text-text">Kyushu University</p>
            </article>
            <article className="rounded-[1.75rem] border border-border/70 bg-panel/80 p-6 shadow-panel backdrop-blur">
              <p className="text-sm text-muted">Domains</p>
              <p className="mt-3 text-xl font-semibold text-text">AI, Mobility, EEG</p>
            </article>
          </div>
        </section>

        <section id="projects" className="space-y-10">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work across automation, machine learning, and research tooling."
            description="A few projects that reflect my interests in practical AI systems, signal understanding, and robust information workflows."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article
                key={project.name}
                className="group rounded-[2rem] border border-border/70 bg-panel/85 p-7 shadow-panel backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-glow"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-accent">
                    0{index + 1}
                  </span>
                  <span className="rounded-full border border-border/60 px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted">
                    {project.category}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-text">
                  {project.name}
                </h3>
                <p className="mt-4 text-base leading-7 text-muted">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="space-y-10">
          <SectionHeading
            eyebrow="Research"
            title="Research directions that connect technical depth with human impact."
            description="These areas guide the kinds of problems I’m excited to investigate, from interpretable AI behavior to multimodal perception and neural data analysis."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {researchAreas.map((area) => (
              <article
                key={area.title}
                className="rounded-[2rem] border border-border/70 bg-gradient-to-b from-white/80 to-white/60 p-7 shadow-panel backdrop-blur dark:from-white/10 dark:to-white/[0.03]"
              >
                <h3 className="text-2xl font-semibold tracking-tight text-text">
                  {area.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-muted">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact">
          <div className="rounded-[2.5rem] border border-border/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.92),rgba(225,235,255,0.85))] p-8 shadow-glow backdrop-blur dark:bg-[linear-gradient(135deg,rgba(14,18,28,0.95),rgba(24,32,49,0.88))] sm:p-10">
            <SectionHeading
              eyebrow="Contact"
              title="Open to research conversations, collaboration, and applied AI projects."
              description="I’m based in Fukuoka, Japan, and I’m happy to connect about research, collaboration, and applied AI projects related to human factors, autonomous driving, and brain signal analysis."
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:ximianmeng@gmail.com"
                className="inline-flex items-center rounded-full bg-text px-6 py-3 text-sm font-semibold text-surface transition hover:opacity-90"
              >
                ximianmeng@gmail.com
              </a>
              <a
                href="https://github.com/mengximian"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full border border-border/70 bg-white/65 px-6 py-3 text-sm font-semibold text-text shadow-panel transition hover:border-accent/30 hover:bg-white/90 dark:bg-white/5 dark:hover:bg-white/10"
              >
                GitHub Profile
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

import Link from "next/link";
import Navbar from "../components/Navbar";

const disciplines = [
  { number: "01", title: "Screenwriting" },
  { number: "02", title: "Ghostwriting" },
  { number: "03", title: "Narrative Development" },
  { number: "04", title: "Book Development" },
];

const capabilities = [
  "Story Architecture",
  "Character Systems",
  "Worldbuilding",
  "Research",
  "Adaptation",
  "Narrative Strategy",
  "Series Development",
  "Literary Development",
  "Visual World Design",
  "Creative Consulting",
];

const principles = [
  {
    number: "I",
    title: "Attention over speed.",
    description:
      "The work begins by looking closely: at what is present, what is missing, and what asks to be understood.",
  },
  {
    number: "II",
    title: "Depth over volume.",
    description:
      "A body of work is built through patience, deliberate choices, and the willingness to stay with an idea.",
  },
  {
    number: "III",
    title: "Meaning over content.",
    description:
      "A story is not material to fill a space. It is a structure made to carry meaning between people.",
  },
  {
    number: "IV",
    title: "Preservation over novelty.",
    description:
      "The archive makes room for work that can be returned to, studied, and kept in conversation with time.",
  },
  {
    number: "V",
    title: "Inquiry over certainty.",
    description:
      "Good development does not close a question too soon. It follows the question until its shape becomes clear.",
  },
  {
    number: "VI",
    title: "Study over consumption.",
    description:
      "The reader is invited to meet the work with attention, and to leave with more than they arrived carrying.",
  },
];

const projects = [
  {
    archiveId: "SAD-BOK-001",
    title: "The Long Inheritance",
    status: "WRITING",
  },
  {
    archiveId: "SAD-BOK-002",
    title: "Memory and the Mineral World",
    status: "EDITING",
  },
  {
    archiveId: "SAD-BOK-003",
    title: "A Field Guide to Silence",
    status: "COMING SOON",
  },
];

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <p className="mb-8 flex items-center gap-4 font-mono text-[9px] tracking-[0.22em] text-archive-muted uppercase sm:mb-10 sm:text-[10px]">
      <span>{number}</span>
      <span aria-hidden="true" className="h-px w-8 bg-archive-divider" />
      <span>{title}</span>
    </p>
  );
}

export default function StudioPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-svh bg-background text-foreground transition-colors duration-300">
        <div className="archive-gutter pt-28 sm:pt-36 lg:pt-40">
          <div className="archive-shell">
            <section
              aria-labelledby="studio-heading"
              className="border-b border-archive-border-strong pb-16 sm:pb-24 lg:pb-32"
            >
              <SectionLabel number="SECTION 01" title="SADWRITA / STUDIO" />
              <div className="grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] lg:items-end lg:gap-16">
                <h1
                  id="studio-heading"
                  className="text-[clamp(2.1rem,7.5vw,9rem)] leading-[0.84] font-bold tracking-[-0.075em]"
                >
                  <span className="block">Stories are</span>
                  <span className="block">constructed long</span>
                  <span className="block">before they are</span>
                  <span className="block">written.</span>
                </h1>
                <div className="max-w-md border-l border-archive-border pl-5 sm:pl-7 lg:mb-2">
                  <p className="font-serif text-xl leading-[1.55] sm:text-2xl">
                    SADWRITA is a literary imprint, a screenwriting practice,
                    and a narrative development studio.
                  </p>
                  <p className="mt-7 font-serif text-base leading-[1.75] text-archive-muted-strong sm:mt-9 sm:text-lg">
                    Develop books, screenplays, essays, and narrative worlds.
                  </p>
                </div>
              </div>
            </section>

            <section
              aria-labelledby="practice-heading"
              className="border-b border-archive-border-strong py-16 sm:py-24 lg:py-32"
            >
              <SectionLabel number="SECTION 02" title="THE WORK" />
              <header className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
                <h2
                  id="practice-heading"
                  className="text-5xl leading-[0.9] font-bold tracking-[-0.06em] sm:text-7xl lg:text-8xl"
                >
                  Practice
                </h2>
                <p className="font-mono text-[10px] tracking-[0.2em] text-archive-muted uppercase sm:pb-2 sm:text-xs">
                  Four Disciplines
                </p>
              </header>
              <div className="grid grid-cols-1 border-l border-t border-archive-border-strong sm:grid-cols-2">
                {disciplines.map((discipline) => (
                  <article
                    key={discipline.number}
                    className="flex min-h-56 min-w-0 flex-col justify-between border-r border-b border-archive-border-strong p-6 sm:min-h-64 sm:p-8 lg:min-h-72 lg:p-10"
                  >
                    <span className="font-mono text-xs tracking-[0.18em] text-archive-muted">
                      {discipline.number}
                    </span>
                    <h3 className="mt-14 max-w-[14ch] text-[clamp(1.75rem,4vw,3.5rem)] leading-[0.98] font-semibold tracking-[-0.05em]">
                      {discipline.title}
                    </h3>
                  </article>
                ))}
              </div>
            </section>

            <section
              aria-labelledby="capabilities-heading"
              className="border-b border-archive-border-strong py-16 sm:py-24 lg:py-32"
            >
              <SectionLabel number="SECTION 03" title="FORMS OF ATTENTION" />
              <header className="mb-10 sm:mb-14">
                <h2
                  id="capabilities-heading"
                  className="max-w-4xl text-[clamp(3rem,8vw,7.5rem)] leading-[0.88] font-bold tracking-[-0.07em]"
                >
                  Selected Capabilities
                </h2>
              </header>
              <ul className="grid grid-cols-2 border-l border-t border-archive-border-strong md:grid-cols-3 lg:grid-cols-5">
                {capabilities.map((capability, index) => (
                  <li
                    key={capability}
                    className="flex min-h-28 min-w-0 flex-col justify-between gap-5 border-r border-b border-archive-border-strong p-4 sm:min-h-32 sm:p-5 lg:min-h-36 lg:p-6"
                  >
                    <span className="font-mono text-[9px] tracking-[0.16em] text-archive-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="break-words text-sm leading-snug tracking-[-0.02em] sm:text-base">
                      {capability}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              id="working-principles"
              aria-labelledby="principles-heading"
              className="scroll-mt-24 border-b border-archive-border-strong py-16 sm:scroll-mt-28 sm:py-24 lg:scroll-mt-32 lg:py-32"
            >
              <SectionLabel number="SECTION 04" title="WORKING PRINCIPLES" />
              <header className="mb-10 sm:mb-14">
                <h2
                  id="principles-heading"
                  className="text-[clamp(3rem,8vw,7.5rem)] leading-[0.88] font-bold tracking-[-0.07em]"
                >
                  Working Principles
                </h2>
              </header>
              <div className="border-t border-archive-divider">
                {principles.map((principle) => (
                  <article
                    key={principle.number}
                    className="grid gap-4 border-b border-archive-divider py-7 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-7 sm:py-9 lg:grid-cols-[6rem_minmax(0,1fr)] lg:gap-12 lg:py-11"
                  >
                    <span className="font-mono text-sm tracking-[0.14em] text-archive-muted sm:pt-2">
                      {principle.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-2xl leading-tight font-medium tracking-[-0.04em] sm:text-3xl lg:text-4xl">
                        {principle.title}
                      </h3>
                      <p className="mt-4 max-w-3xl font-serif text-base leading-[1.7] text-archive-muted-strong sm:mt-5 sm:text-lg">
                        {principle.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section
              aria-labelledby="development-heading"
              className="border-b border-archive-border-strong py-16 sm:py-24 lg:py-32"
            >
              <SectionLabel number="SECTION 05" title="IN PROGRESS" />
              <header className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
                <h2
                  id="development-heading"
                  className="text-[clamp(3rem,8vw,7.5rem)] leading-[0.88] font-bold tracking-[-0.07em]"
                >
                  Current Development
                </h2>
                <Link
                  href="/books"
                  className="inline-flex min-h-11 w-fit items-center border-b border-archive-border-strong pb-2 text-[10px] tracking-[0.2em] uppercase transition-opacity hover:opacity-60 sm:text-xs"
                >
                  View the Imprint <span className="ml-3" aria-hidden="true">→</span>
                </Link>
              </header>
              <div className="grid grid-cols-1 border-l border-t border-archive-border-strong md:grid-cols-3">
                {projects.map((project) => (
                  <article
                    key={project.archiveId}
                    className="flex min-h-60 min-w-0 flex-col border-r border-b border-archive-border-strong p-6 sm:min-h-64 sm:p-8 lg:min-h-80 lg:p-10"
                  >
                    <p className="font-mono text-[10px] tracking-[0.2em] text-archive-muted">
                      {project.archiveId}
                    </p>
                    <h3 className="mt-10 max-w-[16ch] text-3xl leading-[1.02] font-semibold tracking-[-0.05em] sm:mt-14 sm:text-4xl">
                      {project.title}
                    </h3>
                    <span className="mt-auto inline-flex w-fit border border-archive-border-strong px-3 py-2 font-mono text-[9px] tracking-[0.16em] uppercase">
                      {project.status}
                    </span>
                  </article>
                ))}
              </div>
            </section>

            <section
              aria-labelledby="conversation-heading"
              className="py-16 sm:py-24 lg:py-32"
            >
              <SectionLabel number="SECTION 06" title="BEGIN A CONVERSATION" />
              <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:gap-20">
                <div>
                  <h2
                    id="conversation-heading"
                    className="max-w-4xl text-[clamp(3rem,8vw,7.5rem)] leading-[0.88] font-bold tracking-[-0.07em]"
                  >
                    Tell me what you are trying to build.
                  </h2>
                  <p className="mt-8 font-serif text-lg leading-relaxed text-archive-muted-strong sm:mt-10 sm:text-xl">
                    For books, screenplays, and long-form collaborations.
                  </p>
                </div>
                <div className="border-l border-archive-border pl-5 sm:pl-7 lg:mt-3">
                  <p className="max-w-md font-serif text-base leading-[1.8] text-archive-muted-strong sm:text-lg">
                    Explain the work,
                    <br />
                    who it is for,
                    <br />
                    and where it stands.
                  </p>
                  <p className="mt-7 max-w-md font-serif text-base leading-[1.8] text-archive-muted-strong sm:mt-9 sm:text-lg">
                    If it is serious,
                    <br />
                    we will find the shape of it together.
                  </p>
                  <a
                    href="mailto:studio@sadwrita.com"
                    className="mt-10 inline-flex min-h-11 max-w-full items-center break-all border-b border-archive-border-strong pb-2 font-mono text-sm tracking-[0.08em] underline-offset-4 transition-opacity hover:opacity-60 sm:mt-12 sm:text-base"
                  >
                    studio@sadwrita.com
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

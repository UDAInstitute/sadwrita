import Link from "next/link";

export default function HomepageSectionProposition() {
  return (
    <section
      aria-labelledby="proposition-heading"
      className="featured-works-section archive-gutter py-24 sm:py-32 lg:py-44"
    >
      <div className="archive-shell">
        <p
          id="proposition-heading"
          className="type-metadata text-center text-black/60 uppercase"
        >
          03 <span className="mx-3" aria-hidden="true">—</span> The Proposition
        </p>

        <blockquote className="mx-auto mt-10 max-w-6xl text-center font-serif text-[clamp(1.5rem,4.2vw,3.75rem)] leading-[1.14] tracking-[-0.035em] italic sm:mt-14">
          “This is not a website. It is the early foundation of a literary archive where essays, narratives, and transmedia worlds are developed, preserved, and shared across mediums..”
        </blockquote>

        <div className="mt-14 text-center sm:mt-16">
          <Link
            href="/studio"
            className="type-metadata inline-flex min-h-11 items-center border-b border-black/50 font-medium text-black uppercase transition-opacity duration-200 hover:opacity-60"
          >
            Read the Studio <span className="ml-3" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

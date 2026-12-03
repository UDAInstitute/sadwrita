"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Navbar from "./Navbar";
import WorkDurations from "./WorkDurations";
import type { WorkSummary } from "../../lib/work-types";

const filters = ["ALL", "ESSAYS", "PHILOSOPHY", "FRAGMENTS", "POETRY", "NOTES"];

export default function WorksCatalogue({ works }: { works: WorkSummary[] }) {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [query, setQuery] = useState("");

  const filteredWorks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return works.filter((work) => {
      const matchesFilter =
        activeFilter === "ALL" || work.category === activeFilter;
      const matchesQuery =
        !normalizedQuery ||
        `${work.category} ${work.archiveId} ${work.title} ${work.excerpt}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, query, works]);

  return (
    <>
      <Navbar />
      <main className="min-h-svh bg-background pt-20 text-foreground transition-colors duration-300 lg:pt-24">
        <header className="archive-gutter">
          <div className="archive-shell">
            <div className="pt-8 pb-12 sm:pt-10 lg:pt-12 lg:pb-16">
              <p className="type-metadata mb-4 text-right font-mono text-archive-muted">
                01
              </p>
              <h1
                id="works-title"
                className="type-display"
              >
                WORKS
              </h1>
              <p className="type-intro mt-10 max-w-2xl text-archive-muted-strong lg:mt-14">
                The archive of essays, fragments, poetry, and philosophical inquiries.
              </p>
            </div>

            <dl className="grid grid-cols-2 border-t border-archive-divider md:grid-cols-4">
              {[
                ["148", "Archive Entries"],
                ["62", "Essays"],
                ["14", "Books in Progress"],
                ["29", "Fragments"],
              ].map(([value, label], index) => (
                <div
                  key={label}
                  className={`min-w-0 py-7 pr-4 md:pr-8 ${index > 0 ? "border-l border-archive-divider pl-4 md:pl-8" : ""} ${index > 1 ? "border-t border-archive-divider md:border-t-0" : ""}`}
                >
                  <dd className="type-stat max-w-full">
                    {value}
                  </dd>
                  <dt className="type-metadata mt-4 text-archive-muted uppercase">
                    {label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <section className="archive-gutter pt-14 pb-20 lg:pt-20">
          <div className="archive-shell">
            <div className="flex flex-col gap-8 border-b border-archive-divider pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div
                role="group"
                aria-label="Filter works"
                className="flex flex-wrap gap-x-4 gap-y-2 sm:gap-x-8"
              >
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`type-metadata inline-flex min-h-11 items-center border-b border-transparent px-1 uppercase transition-opacity duration-200 ${
                      activeFilter === filter
                        ? "border-foreground text-foreground"
                        : "text-archive-muted hover:text-foreground"
                    }`}
                    aria-pressed={activeFilter === filter}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <label className="block w-full border-b border-archive-border-strong lg:w-[300px]">
                <span className="sr-only">Search the archive</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search the Archive"
                  className="h-11 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-archive-muted-soft"
                />
              </label>
            </div>

            {filteredWorks.length > 0 ? (
              <div className="mt-10 grid grid-cols-1 border border-archive-border-strong md:grid-cols-2 lg:grid-cols-3">
                {filteredWorks.map((work) => (
                  <Link
                    key={work.archiveId}
                    href={`/works/${work.slug}`}
                    className="archive-panel group flex min-w-0 min-h-[390px] flex-col border-b border-archive-border-strong px-7 py-8 md:min-h-[420px] md:px-8 md:[&:nth-child(odd)]:border-r md:[&:nth-child(even)]:border-r-0 lg:min-h-[440px] lg:px-10 lg:py-10 lg:[&:nth-child(odd)]:border-r-0 lg:[&:nth-child(3n+1)]:border-r lg:[&:nth-child(3n+2)]:border-r"
                  >
                    <p className="type-metadata archive-panel-muted min-w-0 break-words font-medium text-archive-muted-strong uppercase">
                      {work.categoryLabel} — {work.archiveId}
                    </p>
                    <h2 className="type-work-heading mt-8 min-w-0 max-w-[340px] break-words">
                      {work.title}
                    </h2>
                    <p className="type-copy archive-panel-muted mt-8 min-w-0 break-words font-serif text-archive-muted-strong">
                      {work.excerpt}
                    </p>
                    <div className="type-metadata archive-panel-muted mt-auto flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-t border-archive-border pt-5 text-archive-muted uppercase">
                      <time className="min-w-0">{work.date}</time>
                      {work.audioUrl ? (
                        <WorkDurations
                          readingTime={work.readingTime}
                          listeningTime={work.listeningTime}
                          className="shrink-0 justify-end"
                        />
                      ) : (
                        <span className="shrink-0">{work.readingTime}</span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-10 border-b border-archive-divider pb-10 text-sm tracking-[0.12em] text-archive-muted uppercase">
                No archive entries found
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useTheme } from "../components/ThemeProvider";
import {
  getFollowedItems,
  saveFollowedItems,
  type FollowedItem,
} from "../../lib/reader-space-data";

type Filter =
  | "all"
  | "writing"
  | "editing"
  | "coming-soon"
  | "published";

export default function BooksPage() {
  const { theme } = useTheme();
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [followedBookIds, setFollowedBookIds] = useState<string[]>([]);
  const [followingLoaded, setFollowingLoaded] = useState(false);
  const [followingError, setFollowingError] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        setFollowedBookIds(
          getFollowedItems()
            .filter((item) => item.type === "book")
            .map((item) => item.id),
        );
      } catch (error) {
        console.error("Unable to read followed books from Reader's Space.", error);
        setFollowingError(
          "Your followed books could not be read. Check browser storage and try again.",
        );
      } finally {
        setFollowingLoaded(true);
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const books = [
    {
      archiveId: "SAD-BOK-001",
      status: "writing",
      title: "The Dogs of Kajola",
      description:
        "A meditation on what is passed down without being asked for — land, language, grief, and the quiet obligations of being born into a story already underway.",
      chapters: [
        "Kpaja Kpaja",
        "The Enforcer",
        "The Speaker",
        "The Debt",
        "The Long View",
      ],
    },
    {
      archiveId: "SAD-BOK-002",
      status: "editing",
      title: "The Path to Sight",
      description:
        "An inquiry into the deep time of stones, and what the mineral world can teach a species that has forgotten how to think on the scale of millennia.",
      chapters: [
        "Obaluaye",
        "The Cave of New Hope",
        "Mineral Time",
        "Deep Continuity",
        "The Long Archive",
      ],
    },
  ];

  const filters = [
    { label: "ALL", value: "all" as const },
    { label: "WRITING", value: "writing" as const },
    { label: "EDITING", value: "editing" as const },
    { label: "COMING SOON", value: "coming-soon" as const },
    { label: "PUBLISHED", value: "published" as const },
  ];

  const filteredBooks =
    activeFilter === "all"
      ? books
      : books.filter((book) => book.status === activeFilter);

  const toggleFollowedBook = (book: (typeof books)[number]) => {
    try {
      const currentItems = getFollowedItems();
      const alreadyFollowed = currentItems.some(
        (item) => item.type === "book" && item.id === book.archiveId,
      );
      const nextItems: FollowedItem[] = alreadyFollowed
        ? currentItems.filter(
            (item) => !(item.type === "book" && item.id === book.archiveId),
          )
        : [
            ...currentItems,
            {
              id: book.archiveId,
              type: "book",
              title: book.title,
              href: "/books",
            },
          ];

      saveFollowedItems(nextItems);
      setFollowedBookIds((current) =>
        alreadyFollowed
          ? current.filter((id) => id !== book.archiveId)
          : [...current, book.archiveId],
      );
      setFollowingError("");
    } catch (error) {
      console.error("Unable to update followed books in Reader's Space.", error);
      setFollowingError(
        "This book could not be saved to Reader's Space. Check browser storage and try again.",
      );
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-svh archive-gutter pt-20 pb-8 text-foreground sm:py-10 lg:pt-24">
        <div className="archive-shell">
        <section className="border-b border-current/15 pb-10 sm:pb-14">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase opacity-60">
                SADWRITA / 02 — IMPRINT
              </p>
              <h1 className="mt-8 text-[clamp(4rem,20vw,12rem)] leading-[0.78] font-black tracking-[-0.08em]">
                Books
              </h1>
            </div>

            <div className="flex items-end">
              <p className="max-w-xl font-serif text-lg leading-relaxed opacity-80 lg:text-[1.65rem]">
                Books are sacred here — not products,
                not content. Witness the construction
                of a larger literary project, volume
                by volume.
              </p>
            </div>
          </div>
        </section>

        <div
          role="group"
          aria-label="Filter books"
          className="mt-8 grid grid-cols-2 border-l border-t border-current/20 sm:mt-10 sm:grid-cols-3 lg:grid-cols-5"
        >
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              aria-pressed={activeFilter === filter.value}
              className={`flex min-h-12 min-w-0 items-center justify-center border-r border-b border-current/20 px-2 py-3 text-center text-[9px] tracking-[0.2em] uppercase transition-colors duration-200 sm:text-[10px] ${
                activeFilter === filter.value
                  ? "bg-current text-background"
                  : "hover:bg-foreground/10"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {filteredBooks.length === 0 ? (
          <section className="mt-16 border border-current/15 px-5 py-16 text-center sm:mt-24 sm:px-8 sm:py-24">
            <p className="text-[10px] tracking-[0.28em] uppercase opacity-50">
              No Books Available
            </p>
            <h2 className="mt-6 text-3xl font-black tracking-[-0.04em]">
              Nothing Here Yet
            </h2>
            <p className="mx-auto mt-6 max-w-xl font-serif text-lg leading-relaxed opacity-70">
              There are currently no books in this stage
              of development. Explore another category
              or return later.
            </p>
          </section>
        ) : (
          <section className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-2">
            {filteredBooks.map((book) => {
              const isIndexOpen = openIndex === book.archiveId;

              return (
                <article key={book.archiveId} className="min-w-0">
                  <button
                    type="button"
                    aria-label={`${isIndexOpen ? "Hide" : "Show"} chapter index for ${book.title}`}
                    aria-expanded={isIndexOpen}
                    onClick={() =>
                      setOpenIndex(isIndexOpen ? null : book.archiveId)
                    }
                    className={`group relative block min-h-80 aspect-square w-full overflow-hidden text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current lg:aspect-[1.15/1] ${
                      theme === "yin"
                        ? "bg-white text-black"
                        : "bg-black text-white"
                    }`}
                  >
                    <span
                      className={`absolute inset-0 p-6 transition-opacity duration-300 sm:p-8 ${
                        isIndexOpen
                          ? "pointer-events-none opacity-0"
                          : "group-hover:opacity-0"
                      }`}
                    >
                      <span className="block text-[10px] tracking-[0.24em] uppercase opacity-50">
                        {book.archiveId}
                      </span>
                      <span className="absolute right-6 bottom-6 left-6 block text-[clamp(2rem,7vw,3rem)] leading-[0.95] font-black tracking-[-0.05em] sm:right-8 sm:bottom-8 sm:left-8">
                        {book.title}
                      </span>
                    </span>

                    <span
                      aria-hidden={!isIndexOpen}
                      className={`absolute inset-0 overflow-y-auto p-6 transition-opacity duration-300 sm:p-8 ${
                        isIndexOpen
                          ? "opacity-100"
                          : "pointer-events-none opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      <span className="block text-[10px] tracking-[0.24em] uppercase opacity-50">
                        Chapter Index
                      </span>
                      <span className="mt-6 block space-y-3 sm:mt-8 sm:space-y-4">
                        {book.chapters.map((chapter, index) => (
                          <span key={chapter} className="flex min-w-0 gap-4">
                            <span className="w-7 shrink-0 text-sm opacity-40">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="min-w-0 break-words text-[clamp(1rem,4vw,1.5rem)] leading-tight tracking-[-0.03em]">
                              {chapter}
                            </span>
                          </span>
                        ))}
                      </span>
                    </span>
                  </button>

                  <div className="mt-6 sm:mt-8">
                    <p className="text-[10px] tracking-[0.28em] uppercase opacity-60">
                      [STATUS: {book.status.toUpperCase()}]
                    </p>
                    <h2 className="mt-4 break-words text-3xl font-black tracking-[-0.05em]">
                      {book.title}
                    </h2>
                    <p className="mt-5 max-w-2xl font-serif text-lg leading-[1.8] opacity-80">
                      {book.description}
                    </p>
                    <p className="mt-6 text-[10px] tracking-[0.2em] uppercase opacity-50">
                      {book.chapters.length} Chapters — Select Cover to View Index
                    </p>
                    <button
                      type="button"
                      disabled={!followingLoaded}
                      aria-pressed={followedBookIds.includes(book.archiveId)}
                      onClick={() => toggleFollowedBook(book)}
                      className="mt-6 inline-flex min-h-11 items-center text-[11px] tracking-[0.2em] uppercase transition-opacity hover:opacity-60 disabled:cursor-wait disabled:opacity-50 sm:mt-8"
                    >
                      {followedBookIds.includes(book.archiveId)
                        ? "✦ Unfollow This Book"
                        : "✦ Follow This Book"}
                    </button>
                    {followedBookIds.includes(book.archiveId) && (
                      <Link
                        href="/readers-space/overview#following"
                        className="ml-5 inline-flex min-h-11 items-center text-[10px] tracking-[0.18em] text-archive-muted underline underline-offset-4 transition-opacity hover:opacity-60"
                      >
                        View in Reader&apos;s Space
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </section>
        )}
        {followingError && (
          <p
            role="alert"
            className="mt-8 border-l border-archive-border-strong pl-4 font-mono text-[10px] leading-relaxed text-archive-muted"
          >
            {followingError}
          </p>
        )}
        </div>
      </main>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";

import { books, type Book } from "../../lib/books";

type HomepageBook = Pick<
  Book,
  "archiveId" | "title" | "description" | "status"
>;

const booksInFormation: HomepageBook[] = [
  ...books.map(({ archiveId, title, description, status }) => ({
    archiveId,
    title,
    description,
    status,
  })),
  {
    archiveId: "SAD-BOK-003",
    title: "A Field Guide to Silence",
    status: "coming-soon",
    description: "A literary project in its early formation.",
  },
];

export default function HomepageSectionBooksInFormation() {
  return (
    <section
      aria-labelledby="books-in-formation-heading"
      className="border-t border-archive-border-strong bg-background archive-gutter py-16 text-foreground transition-colors duration-300 sm:py-24 lg:py-28"
    >
      <div className="archive-shell">
        <p className="type-metadata text-archive-muted-strong uppercase">
          02 <span className="mx-3" aria-hidden="true">—</span> Imprint
        </p>

        <header className="mt-8 flex flex-col gap-8 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="books-in-formation-heading"
            className="type-section-heading max-w-[9ch]"
          >
            Books in Formation
          </h2>
          <Link
            href="/books"
            className="type-metadata inline-flex min-h-11 shrink-0 items-center font-medium uppercase transition-opacity duration-200 hover:opacity-60 sm:mb-2"
          >
            All Books <span className="ml-3" aria-hidden="true">→</span>
          </Link>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 sm:grid-cols-2 sm:gap-10 min-[64rem]:grid-cols-3 min-[64rem]:gap-12">
          {booksInFormation.map((book) => (
            <article key={book.archiveId} className="min-w-0">
              <div className="relative flex aspect-square flex-col justify-between overflow-hidden bg-foreground p-6 text-background sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <Image
                    src="/images/Raven.png"
                    alt=""
                    width={1254}
                    height={1254}
                    className="raven-mark h-10 w-10 object-contain sm:h-12 sm:w-12"
                  />
                  <span className="type-metadata text-archive-inverse-muted">
                    {book.archiveId}
                  </span>
                </div>
                <div>
                  <p className="type-metadata mb-4 text-archive-inverse-muted uppercase">
                    {book.status.replace("-", " ")}
                  </p>
                  <h3 className="type-book-cover break-words">
                    {book.title}
                  </h3>
                </div>
              </div>

              <p className="type-copy mt-5 font-serif text-archive-muted-strong sm:mt-6">
                {book.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

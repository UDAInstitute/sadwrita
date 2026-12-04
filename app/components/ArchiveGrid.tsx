import Link from "next/link";

const archiveEntries = [
  { number: "01", label: "Works", href: "/works" },
  { number: "02", label: "Books", href: "/books" },
  { number: "03", label: "Archive", href: "/archive" },
  { number: "04", label: "Reader's Space", href: "/readers-space" },
  { number: "05", label: "Studio", href: "/studio" },
];

export default function ArchiveGrid() {
  return (
    <section
      aria-label="Archive contents"
      className="bg-background archive-gutter py-14 text-foreground transition-colors duration-300 sm:py-16 lg:py-20"
    >
      <div className="archive-shell grid grid-cols-1 border border-archive-border-strong md:grid-cols-2 min-[64rem]:grid-cols-5">
        {archiveEntries.map((entry) => (
          <Link
            key={entry.number}
            href={entry.href}
            className="archive-panel group flex min-h-52 flex-col justify-between border-b border-archive-border-strong px-7 py-7 last:border-b-0 md:min-h-60 md:[&:nth-child(odd)]:border-r md:[&:nth-child(even)]:border-r-0 md:last:border-r-0 min-[64rem]:aspect-square min-[64rem]:min-h-0 min-[64rem]:border-r min-[64rem]:[&:nth-child(5n)]:border-r-0 lg:px-7 lg:py-7 xl:px-8 xl:py-8"
          >
            <span className="type-metadata archive-panel-muted font-mono text-archive-muted-strong">
              {entry.number}
            </span>
            <span className="type-index-link max-w-[8ch]">
              {entry.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

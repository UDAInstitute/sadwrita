"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import Navbar from "../Navbar";
import { getReaderCard } from "../../../lib/reader-card";

const editorialLinkClass =
  "inline-flex min-h-11 items-center justify-center border-b border-archive-border-strong px-1 pb-3 text-center text-[10px] font-medium tracking-[0.22em] uppercase transition-opacity duration-200 hover:opacity-55 sm:text-[14px]";

export default function ReaderSpaceGateway() {
  const router = useRouter();
  const [hasReaderCard, setHasReaderCard] = useState(false);
  const [entryError, setEntryError] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        setHasReaderCard(Boolean(getReaderCard()));
      } catch (error) {
        console.error("Unable to read the Reader's Card from this browser.", error);
        setEntryError(
          "Your Reader's Card could not be read in this browser. Check local storage access and try again.",
        );
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const enterReaderSpace = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    try {
      const card = getReaderCard();
      setHasReaderCard(Boolean(card));
      router.push(
        card ? "/readers-space/overview" : "/readers-space/request-card",
      );
    } catch (error) {
      console.error("Unable to read the Reader's Card from this browser.", error);
      setEntryError(
        "Your Reader's Card could not be read in this browser. Check local storage access and try again.",
      );
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-svh bg-background pt-20 text-foreground transition-colors duration-300 lg:pt-24">
        <section className="archive-gutter mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1100px] flex-col items-center pt-10 pb-16 text-center sm:pt-12 sm:pb-20 lg:min-h-[calc(100svh-6rem)]">
          <p className="type-metadata font-medium text-archive-muted-strong uppercase">
            SADWRITA / READER&apos;S SPACE
          </p>
          <h1 className="type-display mt-7">
            Reader&apos;s Space
          </h1>
          <p className="type-lead mt-6 font-serif text-archive-muted-strong italic">
            A personal place within the archive.
          </p>
          <p className="type-metadata mt-5 font-mono text-archive-muted">
            A Reader&apos;s Card grants entry to the archive.
          </p>

          <ul className="type-copy mt-8 space-y-4 font-serif sm:mt-10">
            <li>Save writings.</li>
            <li>Collect passages.</li>
            <li>Keep notes.</li>
            <li>Track your reading.</li>
            <li>Follow books as they develop.</li>
          </ul>

          <div className="mt-16 flex flex-col items-center gap-8 sm:mt-[72px] sm:flex-row sm:gap-10">
            <Link
              href="/readers-space/request-card"
              onClick={enterReaderSpace}
              className={editorialLinkClass}
            >
              [ ENTER READER&apos;S SPACE ]
            </Link>
            <Link
              href={
                hasReaderCard
                  ? "/readers-space/card"
                  : "/readers-space/request-card"
              }
              className={editorialLinkClass}
            >
              {hasReaderCard
                ? "[ VIEW READER'S CARD ]"
                : "[ REQUEST READER'S CARD ]"}
            </Link>
          </div>

          {entryError && (
            <p
              role="alert"
              className="mt-6 max-w-lg font-mono text-[11px] leading-relaxed text-archive-muted"
            >
              {entryError}
            </p>
          )}
        </section>
      </main>
    </>
  );
}

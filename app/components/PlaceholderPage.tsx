import Navbar from "./Navbar";

type PlaceholderPageProps = {
  title: string;
  description: string;
  number: string;
};

export default function PlaceholderPage({
  title,
  description,
  number,
}: PlaceholderPageProps) {
  return (
    <>
      <Navbar />
      <main className="archive-gutter min-h-svh bg-background pt-20 pb-8 text-foreground transition-colors duration-300 lg:pt-24">
        <section className="archive-shell flex flex-col justify-between pt-16 sm:pt-24 lg:min-h-[72svh] lg:pt-28">
          <div>
            <p className="type-metadata mb-6 font-mono text-archive-muted">
              {number}
            </p>
            <h1 className="type-display max-w-5xl">
              {title}
            </h1>
            <p className="type-intro mt-10 max-w-xl text-archive-muted-strong lg:mt-14">
              {description}
            </p>
          </div>

          <p className="type-metadata mt-20 border-t border-archive-divider pt-5 text-archive-muted uppercase">
            Under Construction
          </p>
        </section>
      </main>
    </>
  );
}

import RavenLogo from "./Ravenlogo";

export default function Hero() {
  return (
    <section
      aria-label="Sadwrita literary archive"
      className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-background archive-gutter pt-20 pb-10 text-foreground transition-colors duration-300 sm:pt-24"
    >
      <div className="archive-shell flex flex-col items-center text-center">
        <RavenLogo className="mb-8 h-24 w-24 object-contain sm:mb-10 sm:h-32 sm:w-32 lg:mb-12 lg:h-40 lg:w-40" />

        <h1 className="type-wordmark">
          SADWRITA
        </h1>

        <p className="type-kicker mt-10 text-archive-muted-strong uppercase sm:mt-12 lg:mt-14">
          A Literary Archive &amp; Publishing Imprint
        </p>
      </div>
    </section>
  );
}
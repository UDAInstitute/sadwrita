import Hero from "./components/Hero";
import ArchiveGrid from "./components/ArchiveGrid";
import FeaturedWorks from "./components/FeaturedWorks";
import HomepageSectionBooksInFormation from "./components/HomepageSectionBooksInFormation";
import HomepageSectionProposition from "./components/HomepageSectionProposition";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ArchiveGrid />
        <FeaturedWorks />
        <HomepageSectionBooksInFormation />
        <HomepageSectionProposition />
      </main>
    </>
  );
}
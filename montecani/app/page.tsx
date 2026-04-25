// app/page.tsx
// ─────────────────────────────────────────────
// Homepage — assembles all sections.
// Add or remove sections here, or reorder them.
// ─────────────────────────────────────────────

import Header        from "@/components/Header";
import Hero          from "@/components/Hero";
import Welcome       from "@/components/Welcome";
import HeritageStory from "@/components/HeritageStory";
import DogGallery    from "@/components/DogGallery";
import BreedQualities from "@/components/BreedQualities";
import LitterUpdates from "@/components/LitterUpdates";
import ShowTeaser    from "@/components/ShowTeaser";
import ContactCTA    from "@/components/ContactCTA";
import Footer        from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Welcome />
        <HeritageStory />
        <DogGallery />
        <BreedQualities />
        <LitterUpdates />
        <ShowTeaser />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

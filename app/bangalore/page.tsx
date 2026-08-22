import type { Metadata } from "next";
import Hero from "@/components/bangalore/Hero";
import WhyUseSection from "@/components/bangalore/WhyUseSection";
import HeatSection from "@/components/bangalore/HeatSection";
import ComparisonSection from "@/components/bangalore/ComparisonSection";
import NanoSection from "@/components/bangalore/NanoSection";
import PerformanceSection from "@/components/bangalore/PerformanceSection";
import FilmSelector from "@/components/bangalore/FilmSelector";
import InstallationSection from "@/components/bangalore/InstallationSection";
import InstallerSection from "@/components/bangalore/InstallerSection";
import GetStartedSection from "@/components/bangalore/GetStartedSection";
import FAQSection from "@/components/bangalore/FAQSection";

export const metadata: Metadata = {
  title: "Car Window Film in Banglore | SUNKOOL",
};

export default function BangalorePage() {
  return (
    <>
      <Hero />
      <WhyUseSection />
      <HeatSection />
      <ComparisonSection />
      <NanoSection />
      <PerformanceSection />

      {/* Choose Your Film */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <p className="reveal-fade-up eyebrow text-kool">Choose Your Film</p>
          <h2 className="reveal-fade-up headline text-gradient-silver text-balance mt-4 text-[clamp(42px,4vw,64px)]">
            <span className="text-gradient-sun">Choose the Right Window</span>{" "}
            <span className="text-gradient-electric">Film for Your Car in Banglore</span>
          </h2>
          <p className="text-[16px] leading-relaxed text-silver-soft sm:text-[18px] lg:text-[19px] mt-6 max-w-[760px]">
            Different vehicles and driving conditions require different film specifications. Don&rsquo;t
            solely rely on the darkness of the window film when selecting it.
          </p>

          <FilmSelector />
        </div>
      </section>

      <InstallationSection />
      <InstallerSection />
      <GetStartedSection />
      <FAQSection />
    </>
  );
}

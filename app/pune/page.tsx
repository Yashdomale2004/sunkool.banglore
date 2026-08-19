import Image from "next/image";
import type { Metadata } from "next";
import FilmSelector from "@/components/FilmSelector";
import FaqAccordion from "@/components/FaqAccordion";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import GlowCard from "@/components/GlowCard";
import NanoLayerStack from "@/components/NanoLayerStack";
import StatReveal from "@/components/StatReveal";
import { Icon } from "@/components/LandingIcons";
import {
  Eyebrow,
  SectionHeading,
  SubHeading,
  Paragraph,
  CtaLink,
  IconBox,
  IconCard,
} from "@/components/LandingBlocks";

export const metadata: Metadata = {
  title: "Car Window Film in Pune | SUNKOOL",
};

/* ---------- content ---------- */

const films = [
  {
    name: "HD 70",
    vlt: "70%",
    tser: "58%",
    ir: "95%",
    uv: "99%",
    tagline:
      "A lighter, high-clarity grade for drivers who want strong heat rejection without a heavily tinted look.",
  },
  {
    name: "SK 70",
    vlt: "70%",
    tser: "55%",
    ir: "92%",
    uv: "99%",
    tagline:
      "A dependable everyday grade balancing visibility, heat rejection and UV protection.",
  },
];

const performanceStats = [
  { value: "Up to 95%", label: "IR Rejection" },
  { value: "99–100%", label: "UV Protection" },
  { value: "100%", label: "Signal Safe" },
];

const performanceBenefits = [
  {
    icon: "thermometer" as const,
    title: "Cooler Cabin",
    description: "Lower interior temperature on hot Pune afternoons.",
  },
  {
    icon: "eye" as const,
    title: "Clear Visibility",
    description: "Reduced glare for more comfortable day and night driving.",
  },
  {
    icon: "shield" as const,
    title: "Better Protection",
    description: "Helps protect you and your car's interiors from UV exposure.",
  },
];

const heatSpecs = [
  {
    title: "TSER",
    description: "Total Solar Energy Rejected — the proportion of solar energy rejected by the glazing system.",
  },
  {
    title: "IR Rejection",
    description: "How effectively the film helps block infrared energy.",
  },
  {
    title: "VLT",
    description: "Visible Light Transmission — how much visible light passes through the glass.",
  },
  {
    title: "UV Rejection",
    description: "The film's ability to reduce ultraviolet transmission.",
  },
];

const filmLayers = [
  {
    title: "Scratch Resistant Layer",
    description: "Durability and easy maintenance",
  },
  {
    title: "UV Protection Layer",
    description: "Blocks harmful UV rays",
  },
  {
    title: "Nano-Ceramic IR Layer",
    description: "High infrared heat rejection",
  },
  {
    title: "Optical Adhesive Layer",
    description: "Ensures clarity and stability",
  },
  {
    title: "Safety Base Film",
    description: "Shatter resistance and strength",
  },
];

const nanoStats = [
  { icon: "hex" as const, value: "Advanced", label: "Nano-Ceramic" },
  { icon: "sun" as const, value: "Upto 95%*", label: "Heat Rejection" },
  { icon: "uv" as const, value: "Upto 99%*", label: "UV Protection" },
  { icon: "eye" as const, value: "Crystal Clear", label: "Visibility" },
  { icon: "signal" as const, value: "Signal-safe", label: "Technology" },
  { icon: "shield" as const, value: "Long Lasting", label: "Durability" },
];

const whySunkoolFeatures = [
  {
    icon: "heat" as const,
    title: "Heat Rejection",
    description:
      "Designed to reject infrared energy and block solar heat gain through the windows.",
  },
  {
    icon: "uv" as const,
    title: "High UV Protection",
    description:
      "Film grades with high levels of UV rejection for better occupant and interior protection.",
  },
  {
    icon: "eye" as const,
    title: "Optical Clarity",
    description: "High VLT films can be picked to ensure better visibility.",
  },
  {
    icon: "signal" as const,
    title: "Signal-safe Technology",
    description:
      "Non-metallic nano-ceramic construction stays compatible with GPS, cellular and toll-tag systems.",
  },
];

const installSteps = [
  {
    title: "Vehicle Assessment",
    description:
      "Your car model, glass configuration and requirements are assessed to recommend a suitable film grade.",
  },
  {
    title: "Film Selection",
    description:
      "A film grade is chosen based on visibility, heat rejection, appearance and applicable requirements.",
  },
  {
    title: "Precision Installation",
    description:
      "The glass is thoroughly cleaned and prepared, then the film is measured, shaped and applied with care.",
  },
  {
    title: "Final Quality Check",
    description:
      "The completed installation is inspected for edges, bubbles, clarity, finish and warranty documentation.",
  },
];

const installerAreas = [
  { area: "Kharadi", region: "Pune East" },
  { area: "Baner", region: "Pune West" },
  { area: "Hinjawadi", region: "Pune IT Hub" },
];

const commuteAreas = [
  "Hinjawadi",
  "Baner",
  "Wakad",
  "Kharadi",
  "Viman Nagar",
  "Hadapsar",
  "Kothrud",
  "Aundh",
  "Pimpri-Chinchwad",
];

const faqs = [
  {
    q: "What is the best car window tint film for Pune?",
    a: "The choice of film will depend on your needs and vehicle. A driver who prefers better visibility can choose higher VLT film, but another driver who looks forward to more solar rejection can go for a different film, as per the VLT standards.",
  },
  {
    q: "Does ceramic window film help in blocking out heat from the car?",
    a: "Yes, ceramic window films have been designed in such a way that it blocks out infrared rays and solar rays that enter into your car through glass.",
  },
  {
    q: "Is it useful to have nano-ceramic film in Pune?",
    a: "Yes, intense sunlight and solar radiation can increase the cabin heat, even if the weather is comfortable outside. Nano-ceramic films can block solar energy that enters your car through glass.",
  },
  {
    q: "Does SUNKOOL window film block UV rays?",
    a: "UV rejection of SUNKOOL window films ranges between 99–100%, as per the product.",
  },
  {
    q: "Does ceramic window film block GPS/mobile/toll tags signals?",
    a: "SUNKOOL non-metallic nano-ceramic films are signal safe for GPS/mobile/toll tags.",
  },
  {
    q: "Which VLT is suitable for my vehicle?",
    a: "VLT needs to be looked into with respect to the original glass and the relevant laws. The actual VLT of the glazing installed is what should matter, and not just the VLT of the film label.",
  },
  {
    q: "Is car window tint legal in Pune?",
    a: "It is recommended that you follow the laws regarding the vehicle-glass and the relevant VLT.",
  },
  {
    q: "Does dark film reject more heat?",
    a: "Dark film does not necessarily mean heat rejection will be better. Film performance can be assessed based on parameters like TSER, infrared rejection, and VLT.",
  },
  {
    q: "How long is the warranty period for SUNKOOL window film?",
    a: "The warranty period differs for different grades of SUNKOOL film. Check the relevant warranty period of the selected grade of the film.",
  },
  {
    q: "Where can I have my SUNKOOL window film fitted in Pune?",
    a: "Contact SUNKOOL to confirm current installation availability and service options in Pune.",
  },
];

export default function PunePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative min-h-[480px] w-full overflow-hidden bg-black sm:min-h-[calc(100svh_-_5rem)] lg:h-[calc(100svh_-_5rem)]">
        <div className="reveal-image absolute inset-0">
          <Image
            src="/images/pune-hero-car.jpg"
            alt="Family driving with SUNKOOL window film tinted windows in Pune"
            fill
            priority
            className="object-cover object-top"
          />
        </div>
        {/* Fades to solid black at the very bottom so the photo blends into the
            section below, while leaving the scene clear near the top. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, #000 0%, rgba(0,0,0,0.92) 12%, rgba(0,0,0,0.6) 25%, rgba(0,0,0,0.22) 40%, rgba(0,0,0,0.05) 55%, rgba(0,0,0,0) 70%)",
          }}
        />

        <div className="container-lux relative z-10 flex min-h-[480px] flex-col items-center justify-end pb-8 sm:min-h-[calc(100svh_-_5rem)] sm:pb-[40px] lg:h-[calc(100svh_-_5rem)]">
          <div className="hero-reveal flex w-full flex-col items-center text-center">
            <h1
              className="hero-headline headline text-[clamp(36px,7.3vw_+_13px,44px)] sm:text-[clamp(36px,5.5vw,76px)] lg:whitespace-nowrap"
              style={{ filter: "drop-shadow(0 2px 24px rgba(0,0,0,0.85))" }}
            >
              <span className="text-gradient-electric">Car Window Film</span>{" "}
              <span className="text-sun">in Pune</span>
            </h1>

            <p
              className="hero-subtext mx-auto mt-4 max-w-xl text-balance text-[15px] font-bold leading-relaxed text-white sm:mt-6 sm:text-lg lg:max-w-[960px] lg:text-xl"
              style={{ filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.75))" }}
            >
              Pune&rsquo;s bright sunshine can overheat your cabin, create glare, and fade
              your interiors. SUNKOOL nano-ceramic window films block infrared heat and UV
              rays while keeping visibility clear.
            </p>
          </div>
        </div>
      </section>


      {/* 2. Why Use Car Window Film in Pune? */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <p className="reveal-fade-up eyebrow">Pune Heat Protection</p>

          <SectionHeading>
            Why Use <span className="text-kool">Car Window Film</span> in Pune?
          </SectionHeading>

          <Paragraph className="mt-6 max-w-[760px]">
            Pune&rsquo;s sun stays strong through most of the year, especially during
            high-temperature months. Cars exposed to constant sunlight often face heat,
            glare, UV damage, interior fading and reduced comfort during afternoon drives.
          </Paragraph>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <IconCard
              icon="heat"
              color="heat"
              title="Reduce Cabin Heat"
              description="Cabin temperature rises quickly when your car is parked or driven under direct Pune sunlight."
            />
            <IconCard
              icon="glare"
              color="kool"
              title="Reduce Glare"
              description="Harsh sunlight can create distracting glare through the windshield and side windows."
            />
            <IconCard
              icon="uv"
              color="kool"
              title="UV Protect Interiors"
              description="Continuous UV exposure can affect your skin and damage interior surfaces over time."
            />
          </div>

          <p className="mt-8 text-lg font-semibold text-white sm:text-xl">
            The right window film helps solve these problems without making your glass look
            too dark.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-16 sm:gap-6 lg:mt-20">
            {[
              {
                image: "/images/pune-benefit-heat.jpg",
                alt: "Infrared heat rays reflecting off a car's tinted windows",
                icon: "heat" as const,
                color: "heat" as const,
                kool: false,
                title: "Reduce Cabin Heat",
                description:
                  "SUNKOOL nano-ceramic films are designed to reject infrared energy before it contributes to cabin heat, helping create a more comfortable interior — useful for Pune drivers who commute during peak daytime hours or park outdoors.",
              },
              {
                image: "/images/pune-benefit-glare.jpg",
                alt: "Split windshield view showing harsh glare versus clear tinted visibility",
                icon: "windshield" as const,
                color: "kool" as const,
                kool: true,
                title: "Reduce Glare While Driving",
                description:
                  "Strong sunlight can create distracting glare through the windshield and side windows. The right window film can help reduce excessive brightness while maintaining appropriate visibility.",
              },
              {
                image: "/images/pune-benefit-uv.jpg",
                alt: "Ultraviolet rays being blocked by a car window's protective film layer",
                icon: "uv" as const,
                color: "kool" as const,
                kool: true,
                title: "Protect Against UV Exposure",
                description:
                  "SUNKOOL lists UV rejection of up to 99–100% across its window film range, depending on the product, helping reduce prolonged solar exposure to vehicle interiors.",
              },
              {
                image: "/images/pune-benefit-interior.jpg",
                alt: "Split car interior comparison showing sun-faded versus protected upholstery",
                icon: "seat" as const,
                color: "heat" as const,
                kool: false,
                title: "Help Protect Your Car Interior",
                description:
                  "Repeated exposure to sunlight can contribute to fading of dashboard materials, seats, upholstery and door panels. Window film adds a layer of protection.",
              },
            ].map((benefit) => (
              <div
                key={benefit.title}
                className={`group reveal-card flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] lg:min-h-[240px] lg:flex-row ${
                  benefit.kool ? "reveal-card-kool" : ""
                }`}
                style={{
                  borderColor: "rgba(255, 255, 255, 0.18)",
                  boxShadow: "0 26px 60px -26px rgba(0, 0, 0, 0.9)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[rgba(125,211,255,0.55)] opacity-40 blur-3xl transition-opacity duration-500 ease-out group-hover:opacity-80"
                />
                <div className="relative aspect-[16/10] w-full lg:aspect-auto lg:w-[42%] lg:shrink-0">
                  <Image
                    src={benefit.image}
                    alt={benefit.alt}
                    fill
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.9)_100%)] lg:bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.9)_100%)]" />
                </div>
                <div className="min-w-0 flex-1 bg-black/35 p-5 sm:p-6 lg:p-8">
                  <IconBox icon={benefit.icon} color={benefit.color} />
                  <SubHeading className="mt-3 [text-shadow:0_2px_10px_rgba(0,0,0,0.55)]">
                    {benefit.title}
                  </SubHeading>
                  <Paragraph className="mt-3">{benefit.description}</Paragraph>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Built for Pune Roads & Weather */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-[13fr_12fr] lg:gap-16">
            <div className="reveal-fade-up relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 lg:order-1 lg:aspect-auto lg:min-h-[420px]">
              <Image
                src="/images/pune-expressway-skyline.png"
                alt="Elevated expressway and skyline in Pune at golden hour"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            <div>
              <Eyebrow color="kool">Built for Pune Roads &amp; Weather</Eyebrow>
              <SectionHeading>
                <span className="text-gradient-electric">Engineered for</span> Pune&rsquo;s{" "}
                <span className="text-heat">Heat</span>, Roads &amp; Lifestyle
              </SectionHeading>

              <div className="reveal-stagger mt-6 grid grid-cols-2 gap-4 sm:mt-8 sm:gap-6">
                {[
                  { icon: "sun" as const, label: "Intense afternoon sunlight" },
                  { icon: "road" as const, label: "Long drives on the Mumbai-Pune Expressway" },
                  { icon: "traffic" as const, label: "Traffic in Hinjawadi, Baner, Wakad" },
                  {
                    icon: "pin" as const,
                    label: "Daily commutes across Kharadi, Viman Nagar, Hadapsar & beyond",
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <span className="text-kool">
                      <Icon name={item.icon} />
                    </span>
                    <p className="mt-3 text-[15px] leading-relaxed text-silver-soft sm:text-base">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-sm leading-relaxed text-silver-soft">
                SUNKOOL also serves drivers across {commuteAreas.slice(5).join(", ")} and the
                wider Pune region.
              </p>

              <p className="mt-6 text-lg font-semibold text-white sm:text-xl">
                Less solar heat. Less glare. More comfortable driving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SUNKOOL Nano-Ceramic Technology */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
          <div className="grid gap-8 sm:gap-12 lg:grid-cols-[43fr_57fr] lg:gap-16">
            <div>
              <Eyebrow color="white">SUNKOOL Nano-Ceramic Technology</Eyebrow>
              <SectionHeading>
                <span className="text-sun">More Than Just</span>
                <br />
                <span className="text-gradient-electric">Dark Glass.</span>
              </SectionHeading>

              <Paragraph className="mt-6">
                A common misconception is that darker window film automatically provides
                better heat protection. It doesn&rsquo;t.
              </Paragraph>
              <Paragraph className="mt-4">
                The darkness of a film is primarily related to its VLT, while heat rejection
                depends on the film&rsquo;s optical and material properties. Nano-ceramic films
                use ceramic particles within the film structure to help reject infrared energy
                while maintaining optical clarity and signal performance.
              </Paragraph>

              <div className="reveal-stagger mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
                {whySunkoolFeatures.map((feature) => (
                  <GlowCard
                    key={feature.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7"
                  >
                    <span className="glow-card-icon text-kool">
                      <Icon name={feature.icon} />
                    </span>
                    <p className="text-gradient-silver mt-4 font-display text-lg font-semibold sm:text-xl">
                      {feature.title}
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-silver-soft sm:text-base sm:line-clamp-2 lg:line-clamp-1">
                      {feature.description}
                    </p>
                  </GlowCard>
                ))}
              </div>
            </div>

            <NanoLayerStack layers={filmLayers} />
          </div>

          <div className="reveal-stagger mt-10 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-white/10 pt-8 sm:mt-14 sm:gap-x-6 sm:gap-y-10 sm:pt-12 sm:grid-cols-3 lg:grid-cols-6">
            {nanoStats.map((stat, index) => (
              <div key={stat.label} className="flex items-center gap-4">
                <span className="text-kool">
                  <Icon name={stat.icon} />
                </span>
                <div>
                  <p className="text-gradient-silver font-display text-base font-semibold sm:text-lg">
                    <StatReveal value={stat.value} index={index} />
                  </p>
                  <p className="text-sm text-silver-soft">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-fog">
            *Values vary based on film series and VLT selected.
          </p>
        </div>
      </section>

      {/* 5. Performance */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <Eyebrow color="kool">Performance You Can Feel</Eyebrow>
          <SectionHeading>
            <span className="text-sun">Performance</span>{" "}
            <span className="text-gradient-electric">By The Numbers</span>
          </SectionHeading>

          <div className="reveal-stagger mt-8 grid gap-6 border-t border-white/10 pt-8 sm:mt-10 sm:gap-8 sm:pt-10 sm:grid-cols-3">
            {performanceStats.map((stat, index) => (
              <div key={stat.label}>
                <p className="text-gradient-electric font-display text-4xl font-extrabold sm:text-5xl">
                  <StatReveal
                    value={stat.value}
                    index={index}
                    from={index === 0 ? 75 : undefined}
                  />
                </p>
                <p className="mt-2 text-sm font-medium uppercase tracking-wide text-fog sm:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="reveal-stagger mt-8 grid gap-4 border-t border-white/10 pt-8 sm:mt-10 sm:pt-10 sm:grid-cols-3">
            {performanceBenefits.map((benefit) => (
              <div key={benefit.title} className="flex items-start gap-4">
                <span className="text-kool">
                  <Icon name={benefit.icon} />
                </span>
                <div>
                  <p className="text-gradient-silver font-display text-[15px] font-semibold sm:text-base">
                    {benefit.title}
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-silver-soft">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal-stagger mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:mt-10 sm:gap-6 sm:pt-10 lg:grid-cols-4">
            {heatSpecs.map((spec) => (
              <div key={spec.title}>
                <p className="font-display text-[15px] font-bold text-kool sm:text-base">{spec.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-silver-soft">{spec.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Choose Your Film */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <Eyebrow color="kool">Choose Your Film</Eyebrow>
          <SectionHeading>
            <span className="text-gradient-electric">Choose the Right Window</span> Film for
            Your Car in Pune
          </SectionHeading>

          <Paragraph className="mt-6 max-w-[760px]">
            Different vehicles and driving conditions require different film specifications.
            Don&rsquo;t solely rely on the darkness of the window film when selecting it.
          </Paragraph>

          <FilmSelector films={films} />

          <p className="mt-4 text-sm leading-relaxed text-fog">
            The published specifications are product-level figures and may vary between
            batches.
          </p>

          <div className="mt-10 sm:mt-16 lg:mt-20">
            <SubHeading>Prefer a lighter appearance?</SubHeading>
            <Paragraph className="mt-3">
              HD 70 or SK 70 may be considered when visibility and a lighter appearance are
              important.
            </Paragraph>
          </div>

          <div className="reveal-fade-up mt-6 rounded-2xl border border-sun/30 bg-gradient-to-r from-black via-sun/10 to-sun/25 p-5 sm:mt-8 sm:p-7">
            <p className="text-[15px] leading-loose text-silver-soft sm:text-base sm:leading-loose">
              <span className="font-semibold text-sun">VLT &amp; Regulations:</span> SUNKOOL&rsquo;s
              regulations information references CMVR Rule 100 and IS 2553 (Part 2): 2019
              (Revision 1) for vehicle glazing and VLT requirements. The final VLT is
              determined by the combination of the original vehicle glass and the applied
              film — a film labelled with a particular VLT percentage does not necessarily
              mean the finished vehicle glass will have the same VLT. Confirm current
              applicable requirements before installing window film.
            </p>
          </div>

          <CtaLink href="/contact">
            Not sure which film is suitable for your vehicle? Ask SUNKOOL &rarr;
          </CtaLink>
        </div>
      </section>

      {/* 7. Before / After */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-[720px] text-center">
            <Eyebrow color="white">See The Difference</Eyebrow>
            <SectionHeading>
              <span className="text-sun">Reduced Glare.</span>{" "}
              <span className="text-gradient-electric">Cooler Cabin.</span>
            </SectionHeading>
            <Paragraph className="mx-auto mt-6 max-w-[560px]">
              Drag the slider to see how SUNKOOL nano-ceramic film changes the light coming
              through the glass.
            </Paragraph>
          </div>

          <div className="mt-10">
            <BeforeAfterSlider
              beforeSrc="/images/windshield-before.jpg"
              afterSrc="/images/windshield-after.jpg"
              beforeAlt="Harsh sunlight and glare through a car windshield without SUNKOOL window film"
              afterAlt="Reduced glare and a cooler cabin through a car windshield with SUNKOOL nano-ceramic window film"
            />
          </div>
        </div>
      </section>

      {/* 8. Professional Installation Process */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <Eyebrow color="kool">Professional Installation Process</Eyebrow>
          <SectionHeading>
            <span className="text-sun">Professional Car Window</span>{" "}
            <span className="text-gradient-electric">Film Installation in Pune</span>
          </SectionHeading>

          <Paragraph className="mt-6 max-w-[760px]">
            Even high-quality film can deliver a poor result if it is incorrectly installed.
            Professional installation helps ensure proper glass preparation, accurate film
            positioning, clean edges, minimal visual distortion and a consistent finish.
          </Paragraph>

          <div className="reveal-stagger mt-8 grid gap-5 sm:mt-10 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {installSteps.map((step, index) => (
              <div
                key={step.title}
                className="reveal-card reveal-card-kool rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
              >
                <span className="reveal-card-icon text-gradient-electric font-display text-3xl font-extrabold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-gradient-silver mt-3 font-display text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-silver-soft">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <CtaLink href="/contact">Talk to SUNKOOL About Installation &rarr;</CtaLink>
        </div>
      </section>

      {/* 9. Find SUNKOOL in Pune */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow color="kool">Find SUNKOOL in Pune</Eyebrow>
              <SectionHeading>
                Authorised{" "}
                <span className="text-sun italic">Sun</span>
                <span className="mr-1 text-gradient-electric italic">kool</span>{" "}
                Installers
              </SectionHeading>
            </div>
            <CtaLink href="/contact">Contact for full list &rarr;</CtaLink>
          </div>

          <div className="reveal-stagger mt-8 grid gap-5 sm:mt-10 sm:gap-6 sm:grid-cols-3">
            {installerAreas.map((installer) => (
              <div
                key={installer.area}
                className="reveal-card rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.06] sm:p-6"
              >
                <span className="reveal-card-icon text-heat">
                  <Icon name="pin" />
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-fog">
                  SUNKOOL Authorised Installer
                </p>
                <h3 className="text-gradient-silver mt-1 font-display text-lg font-semibold sm:text-xl">
                  {installer.area}
                </h3>
                <p className="mt-1 text-[15px] text-silver-soft">{installer.region}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-silver-soft">
                  Car Window Film Installation
                </p>
                <CtaLink href="/contact">Get Directions &amp; Contact &rarr;</CtaLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-[720px] text-center">
            <Eyebrow color="kool">FAQ's</Eyebrow>
            <SectionHeading>FAQ's</SectionHeading>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

    </>
  );
}

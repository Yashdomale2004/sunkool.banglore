import Image from "next/image";
import { IconFacebook, IconInstagram, IconLinkedIn, IconYoutube } from "./Icons";

const PHONE = "+91 7028146972";
const EMAIL = "info@sunkool.in";
const ADDRESS = "Sunkool Solution 32/33, Mayfair, Near AIR, Congress Nagar, Nagpur – 440012, Maharashtra";

const socialLinks = [
  { label: "Instagram", Icon: IconInstagram, href: "https://www.instagram.com/sunkool_india" },
  {
    label: "Facebook",
    Icon: IconFacebook,
    href: "https://www.facebook.com/people/Sunkool-India/61585242487476/?rdid=cjGh4cLp43f5PUaz&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1MHPqZzJYL%2F",
  },
  { label: "YouTube", Icon: IconYoutube, href: "https://www.youtube.com/@sunkool" },
  { label: "LinkedIn", Icon: IconLinkedIn, href: "https://www.linkedin.com/company/sunkool-solution/" },
];

const columns = [
  {
    heading: "Products",
    links: [
      { label: "Window Film", href: "https://www.sunkool.in/window-film" },
      { label: "Paint Protection", href: "https://www.sunkool.in/ppf" },
      { label: "Ultra Edge", href: "https://www.sunkool.in/ultra-edge" },
      { label: "Compare & Configure", href: "https://www.sunkool.in/compare" },
    ],
  },
  {
    heading: "Ownership",
    links: [
      { label: "Warranty", href: "https://www.sunkool.in/warranty" },
      { label: "Contact", href: "https://www.sunkool.in/contact" },
      { label: "Regulations", href: "https://www.sunkool.in/regulations" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Our Journey", href: "https://www.sunkool.in/our-journey" },
      { label: "Blog", href: "https://www.sunkool.in/blog" },
      { label: "Become a Dealer", href: "https://www.sunkool.in/become-dealer" },
    ],
  },
];

const legalLinks = [
  { label: "Terms & Conditions", href: "https://www.sunkool.in/terms-and-conditions" },
  { label: "Privacy Policy", href: "https://www.sunkool.in/privacy-policy" },
  { label: "Disclaimer", href: "https://www.sunkool.in/disclaimer" },
  { label: "Contact", href: "https://www.sunkool.in/contact" },
];

export default function Footer() {
  return (
    <footer
      className="relative w-full overflow-hidden lg:flex lg:h-[590px] lg:flex-col"
      style={{ background: "linear-gradient(180deg, #0a0a0c 0%, #060608 100%)", boxSizing: "border-box" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[420px]"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, rgba(88,167,232,0.07) 0%, rgba(88,167,232,0.025) 45%, transparent 75%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px overflow-visible">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(125,170,220,0) 0%, rgba(125,170,220,0.25) 50%, rgba(125,170,220,0) 100%)",
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[10px] w-[55%] -translate-x-1/2 -translate-y-1/2 blur-md"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(140,190,255,0.3) 0%, rgba(125,170,220,0.1) 45%, rgba(125,170,220,0) 75%)",
          }}
        />
      </div>
      <div
        className="container-lux relative z-10 grid gap-12 pt-14 pb-20 sm:pt-16 sm:pb-24 lg:h-[480px] lg:flex-shrink-0 lg:grid-cols-[1.8fr_1fr_1fr_1fr] lg:content-center lg:gap-x-20 lg:py-0"
        style={{ boxSizing: "border-box" }}
      >
        <div className="max-w-md">
          <a
            href="https://www.sunkool.in/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SUNKOOL home"
            className="inline-block"
          >
            <Image
              src="/logo.png"
              alt="SUNKOOL"
              width={220}
              height={55}
              className="h-auto w-[85px] object-contain brightness-110"
            />
          </a>
          <p className="mt-4 text-[15px] font-medium leading-relaxed text-silver-soft sm:text-base">
            Engineered to defeat heat. Premium automotive films and nano-ceramic heat rejection technology,
            engineered for extreme conditions.
          </p>
          <div className="mt-5 max-w-[320px] space-y-1 text-[15px] font-medium text-silver-soft">
            <p>{PHONE}</p>
            <p>{EMAIL}</p>
            <p>{ADDRESS}</p>
          </div>
          <p className="eyebrow mt-8 font-bold text-white">Follow Us</p>
          <div className="mt-4 flex items-center gap-3">
            {socialLinks.map(({ label, Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-silver-soft transition-colors hover:border-white/25 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <nav key={column.heading} aria-label={column.heading} className="lg:translate-x-4 lg:translate-y-6">
            <p className="eyebrow text-white">{column.heading}</p>
            <ul className="mt-4 space-y-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-medium text-silver-soft transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div
        className="lg:flex lg:h-[120px] lg:flex-shrink-0 lg:items-start"
        style={{ boxSizing: "border-box" }}
      >
        <div className="container-lux flex flex-col gap-4 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between lg:w-full lg:pt-6 lg:pb-0">
          <p className="text-sm text-fog">&copy; {new Date().getFullYear()} SUNKOOL. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-silver-soft transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

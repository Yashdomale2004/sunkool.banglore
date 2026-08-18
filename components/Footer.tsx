import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-black">
      <div className="container-lux flex flex-col gap-8 py-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
        <div className="max-w-md">
          <Link href="/" aria-label="SUNKOOL home" className="inline-block">
            <Image
              src="/logo.png"
              alt="SUNKOOL"
              width={220}
              height={55}
              className="h-10 w-auto object-contain brightness-110"
            />
          </Link>
          <p className="mt-4 text-[15px] leading-relaxed text-silver-soft sm:text-base">
            SUNKOOL nano-ceramic window films help reduce cabin heat, block UV rays and
            cut glare on Pune&rsquo;s roads &mdash; without compromising visibility.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            <Link
              href="/"
              className="text-[15px] font-medium text-silver-soft transition-colors hover:text-white sm:text-base"
            >
              Home
            </Link>
            <Link
              href="/contact"
              className="text-[15px] font-medium text-silver-soft transition-colors hover:text-white sm:text-base"
            >
              Contact
            </Link>
          </nav>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-heat/40 bg-heat/10 px-6 py-2.5 font-display text-sm font-semibold text-heat transition-colors duration-300 ease-[var(--ease-lux)] hover:bg-heat/20"
          >
            Get a Quote
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-lux py-6">
          <p className="text-sm text-fog">
            &copy; {year} SUNKOOL. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

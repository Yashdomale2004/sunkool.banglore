import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-black" style={{ height: "var(--header-height)" }}>
        <nav className="container-lux flex h-full items-center justify-between">
          <Link
            className="relative z-10 block"
            aria-label="SUNKOOL home"
            href="https://www.sunkool.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/logo.png"
              alt="SUNKOOL"
              width={260}
              height={65}
              priority
              className="h-12 w-auto object-contain brightness-110 sm:h-14"
            />
          </Link>
        </nav>
      </header>
      <div style={{ height: "var(--header-height)" }} aria-hidden="true" />
    </>
  );
}

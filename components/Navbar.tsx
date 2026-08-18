import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-black"
      style={{ height: 80 }}
    >
      <nav className="container-lux flex h-full items-center justify-between">
        <Link className="relative z-10 block" aria-label="SUNKOOL home" href="/">
          <Image
            src="/logo.png"
            alt="SUNKOOL"
            width={220}
            height={55}
            priority
            className="h-10 w-auto object-contain brightness-110 sm:h-11"
          />
        </Link>
      </nav>
    </header>
  );
}

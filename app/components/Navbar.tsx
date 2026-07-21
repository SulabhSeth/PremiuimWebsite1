"use client";

import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "#" },
  { name: "Services", href: "#" },
  { name: "About", href: "#" },
  { name: "Contact", href: "#" },
];

export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <div className="container-custom py-6">
        <nav className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-7 py-4 backdrop-blur-xl">
          <Link
            href="/"
            className="text-xl font-semibold tracking-wide"
          >
            ARCH.
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm text-zinc-300 transition-colors duration-300 hover:text-white"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <button className="rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-medium transition-all duration-300 hover:bg-[var(--color-primary-hover)]">
            Let's Talk
          </button>
        </nav>
      </div>
    </header>
  );
}
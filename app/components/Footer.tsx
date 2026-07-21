import Link from "next/link";
import { Send, Globe, Bird, ArrowUpRight } from "lucide-react";

const links = [
  { title: "Home", href: "/" },
  { title: "Projects", href: "#" },
  { title: "Services", href: "#" },
  { title: "About", href: "#" },
  { title: "Contact", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-24">
      <div className="container-custom">
        <div className="grid gap-16 lg:grid-cols-[2fr_1fr_1fr]">
          {/* Left */}
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-[var(--color-primary)]">
              ARCH.
            </span>

            <h2 className="mt-5 max-w-xl text-5xl font-bold leading-tight">
              Let's Build Something Extraordinary.
            </h2>

            <p className="mt-6 max-w-lg text-zinc-400">
              We create timeless architecture with modern design principles,
              blending innovation and elegance into every project.
            </p>

            <button className="mt-10 inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] px-7 py-4 font-medium text-black transition-all duration-300 hover:scale-105">
              Start Your Project
              <ArrowUpRight size={18} />
            </button>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Navigation</h3>

            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 transition hover:text-white"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Follow</h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="rounded-full border border-white/10 p-3 transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-black"
              >
                <Globe size={20} />
              </a>

              <a
                href="#"
                className="rounded-full border border-white/10 p-3 transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-black"
              >
                <Globe size={20} />
              </a>

              <a
                href="#"
                className="rounded-full border border-white/10 p-3 transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-black"
              >
                <Bird size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-zinc-500 md:flex-row">
          <p>© 2026 ARCH. All Rights Reserved.</p>

          <p>Designed & Developed with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
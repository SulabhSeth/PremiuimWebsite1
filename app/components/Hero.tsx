import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,107,0,0.18),transparent_35%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0a0a0a,#070707)]" />

      <div className="container-custom relative z-10 grid min-h-[calc(100vh-7rem)] items-center gap-20 lg:grid-cols-[1.1fr_0.9fr]">
        {/* LEFT */}
        <div>
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs uppercase tracking-[0.35em] text-zinc-400 backdrop-blur-xl">
            Luxury Architecture
          </span>

          <h1 className="mt-8 text-[3.5rem] font-bold leading-[0.9] sm:text-[5rem] lg:text-[7rem]">
            Design
            <br />
            Beyond
            <br />
            Limits.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
            We create premium architecture that blends modern aesthetics,
            timeless elegance and innovative thinking into every project.
          </p>

          <div className="mt-12 flex flex-wrap gap-5">
            <button className="group flex items-center gap-3 rounded-full bg-[var(--color-primary)] px-8 py-4 font-semibold text-black transition-all duration-500 hover:scale-105">
              View Projects

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button className="rounded-full border border-white/10 bg-white/5 px-8 py-4 backdrop-blur transition hover:border-white/20 hover:bg-white/10">
              Our Story
            </button>
          </div>

          {/* Bottom Info */}
          <div className="mt-20 flex flex-wrap gap-16">
            <div>
              <h3 className="text-4xl font-bold">250+</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.25em] text-zinc-500">
                Projects
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">18</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.25em] text-zinc-500">
                Years
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">42</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.25em] text-zinc-500">
                Awards
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative">
          {/* Glow */}
          <div className="absolute -inset-10 rounded-[50px] bg-orange-500/20 blur-[120px]" />

          {/* Main Image */}
          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
            <Image
              src="/images/hero.jpg"
              alt="Architecture"
              width={900}
              height={1200}
              priority
              className="h-[720px] w-full object-cover"
            />
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-10 -left-10 w-72 rounded-[28px] border border-white/10 bg-black/70 p-6 backdrop-blur-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-primary)]">
              Featured
            </p>

            <h3 className="mt-4 text-2xl font-semibold">
              Skyline Residence
            </h3>

            <p className="mt-4 leading-7 text-zinc-400">
              Award-winning luxury residence designed with modern minimalism.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
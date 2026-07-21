import Image from "next/image";
import SectionHeading from "./SectionHeading";

export default function AboutSection() {
  return (
    <section className="py-32">
      <div className="container-custom grid items-center gap-20 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -left-6 -top-6 h-48 w-48 rounded-full bg-[var(--color-primary)]/15 blur-3xl" />

          <div className="relative overflow-hidden rounded-[32px] border border-white/10">
            <Image
              src="/images/about.jpg"
              alt="Architecture Studio"
              width={800}
              height={1000}
              className="h-[650px] w-full object-cover"
            />
          </div>
        </div>

        <div>
          <SectionHeading
            badge="Who We Are"
            title="Architecture That Inspires Future Generations."
          />

          <p className="mt-8 text-lg leading-8 text-zinc-400">
            We believe architecture is more than creating buildings—it is about
            designing experiences. Every project combines innovation,
            sustainability, and timeless aesthetics.
          </p>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            From luxury residences to commercial landmarks, our team focuses on
            exceptional craftsmanship, thoughtful planning, and attention to
            every detail.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <h3 className="text-4xl font-bold text-[var(--color-primary)]">
                15+
              </h3>
              <p className="mt-2 text-zinc-400">Years of Excellence</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <h3 className="text-4xl font-bold text-[var(--color-primary)]">
                300+
              </h3>
              <p className="mt-2 text-zinc-400">Successful Projects</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
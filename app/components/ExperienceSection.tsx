import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section className="relative py-40">
      <div className="container-custom">
        <div className="grid items-center gap-24 lg:grid-cols-2">
          {/* Left */}
          <div className="sticky top-32">
            <p className="mb-5 text-sm uppercase tracking-[0.35em] text-[var(--color-primary)]">
              Our Philosophy
            </p>

            <h2 className="text-5xl font-bold leading-[0.9] lg:text-7xl">
              Design
              <br />
              That
              <br />
              Lasts.
            </h2>

            <p className="mt-8 max-w-lg text-lg leading-8 text-zinc-400">
              Every building should feel timeless. We blend architecture,
              engineering and storytelling to create spaces that people
              remember for decades.
            </p>

            <button className="group mt-10 flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-8 py-4 transition-all duration-300 hover:border-[var(--color-primary)]">
              Discover More

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          </div>

          {/* Right */}
          <div className="space-y-8">
            {/* Card 1 */}
            <div className="overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.03]">
              <Image
                src="/images/project-1.jpg"
                alt=""
                width={800}
                height={1000}
                className="h-[500px] w-full object-cover"
              />

              <div className="p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-primary)]">
                  Residential
                </p>

                <h3 className="mt-4 text-3xl font-semibold">
                  Skyline Residence
                </h3>

                <p className="mt-5 leading-8 text-zinc-400">
                  A luxury residence designed with contemporary materials,
                  generous daylight and elegant interiors.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.03]">
              <Image
                src="/images/project-2.jpg"
                alt=""
                width={800}
                height={1000}
                className="h-[500px] w-full object-cover"
              />

              <div className="p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-primary)]">
                  Commercial
                </p>

                <h3 className="mt-4 text-3xl font-semibold">
                  Innovation Hub
                </h3>

                <p className="mt-5 leading-8 text-zinc-400">
                  Flexible workspaces with sustainable architecture and a
                  strong emphasis on collaboration.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.03]">
              <Image
                src="/images/project-3.jpg"
                alt=""
                width={800}
                height={1000}
                className="h-[500px] w-full object-cover"
              />

              <div className="p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-primary)]">
                  Hospitality
                </p>

                <h3 className="mt-4 text-3xl font-semibold">
                  Coastal Resort
                </h3>

                <p className="mt-5 leading-8 text-zinc-400">
                  Premium hospitality spaces combining nature, luxury and
                  modern architecture into one seamless experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
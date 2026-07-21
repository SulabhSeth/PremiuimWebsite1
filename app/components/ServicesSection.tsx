import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const services = [
  {
    number: "01",
    title: "Architecture Design",
    description:
      "Creating timeless spaces with modern aesthetics and sustainable planning.",
  },
  {
    number: "02",
    title: "Interior Design",
    description:
      "Elegant interiors that balance functionality with luxurious experiences.",
  },
  {
    number: "03",
    title: "Urban Planning",
    description:
      "Developing smart environments focused on community and future growth.",
  },
  {
    number: "04",
    title: "Landscape Design",
    description:
      "Blending nature and architecture into one harmonious environment.",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-32">
      <div className="container-custom">
        <SectionHeading
          badge="Services"
          title="What We Do"
          description="Every project starts with understanding your vision and transforming it into meaningful architecture."
        />

        <div className="mt-20 space-y-6">
          {services.map((service) => (
            <div
              key={service.number}
              className="group flex flex-col gap-8 rounded-[28px] border border-white/10 bg-white/[0.03] p-8 transition-all duration-500 hover:border-[var(--color-primary)] md:flex-row md:items-center md:justify-between"
            >
              <div className="flex gap-8">
                <span className="text-lg font-semibold text-[var(--color-primary)]">
                  {service.number}
                </span>

                <div>
                  <h3 className="text-3xl font-semibold">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-xl leading-7 text-zinc-400">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:bg-[var(--color-primary)] group-hover:text-black">
                <ArrowUpRight size={22} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
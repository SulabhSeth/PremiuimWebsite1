import SectionHeading from "./SectionHeading";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "John Anderson",
    role: "CEO, UrbanSpace",
    review:
      "Working with this team was an exceptional experience. Their attention to detail and design philosophy exceeded every expectation.",
  },
  {
    name: "Sophia Miller",
    role: "Villa Owner",
    review:
      "The final result was beyond what we imagined. Every corner feels luxurious, functional, and timeless.",
  },
  {
    name: "Michael Carter",
    role: "Property Developer",
    review:
      "Professional, creative and highly responsive. Their work has elevated our brand and projects significantly.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-32">
      <div className="container-custom">
        <SectionHeading
          badge="Testimonials"
          title="What Our Clients Say"
          description="We believe great relationships create great architecture."
          align="center"
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--color-primary)]"
            >
              <div className="mb-8 flex gap-1 text-[var(--color-primary)]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    fill="currentColor"
                    strokeWidth={0}
                  />
                ))}
              </div>

              <p className="text-lg leading-8 text-zinc-300">
                "{item.review}"
              </p>

              <div className="mt-10 border-t border-white/10 pt-6">
                <h4 className="text-lg font-semibold">{item.name}</h4>
                <p className="mt-1 text-sm text-zinc-500">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
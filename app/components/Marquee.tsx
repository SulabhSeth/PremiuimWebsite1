export default function Marquee() {
  const items = [
    "Architecture",
    "Interior Design",
    "Luxury Villas",
    "Commercial Spaces",
    "Urban Planning",
    "Landscape",
  ];

  return (
    <section className="overflow-hidden border-y border-white/10 bg-white/[0.03] py-8">
      <div className="flex w-max animate-marquee gap-20">
        {[...items, ...items].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-6 whitespace-nowrap"
          >
            <span className="text-3xl font-semibold text-white">
              {item}
            </span>

            <span className="text-[var(--color-primary)] text-2xl">
              ✦
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
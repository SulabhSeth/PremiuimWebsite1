const stats = [
  {
    value: "250+",
    label: "Projects Completed",
  },
  {
    value: "18",
    label: "Years Experience",
  },
  {
    value: "32",
    label: "Design Awards",
  },
  {
    value: "100%",
    label: "Client Satisfaction",
  },
];

export default function StatsSection() {
  return (
    <section className="py-24">
      <div className="container-custom">
        <div className="grid gap-px overflow-hidden rounded-[32px] border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-[var(--color-surface)] p-10 transition-all duration-300 hover:bg-[var(--color-surface-light)]"
            >
              <h3 className="text-5xl font-bold text-[var(--color-primary)]">
                {item.value}
              </h3>

              <p className="mt-4 text-sm uppercase tracking-[0.2em] text-zinc-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
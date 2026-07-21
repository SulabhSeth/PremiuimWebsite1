import Image from "next/image";

type ProjectCardProps = {
  image: string;
  category: string;
  title: string;
};

export default function ProjectCard({
  image,
  category,
  title,
}: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-white/20">
      <div className="overflow-hidden">
        <Image
          src={image}
          alt={title}
          width={700}
          height={900}
          className="h-[420px] w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      <div className="p-8">
        <span className="text-xs uppercase tracking-[0.3em] text-[var(--color-primary)]">
          {category}
        </span>

        <h3 className="mt-4 text-3xl font-semibold leading-tight">
          {title}
        </h3>

        <button className="mt-8 flex items-center gap-2 text-sm uppercase tracking-widest text-zinc-300 transition-colors duration-300 group-hover:text-white">
          View Project
          <span className="transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </button>
      </div>
    </article>
  );
}
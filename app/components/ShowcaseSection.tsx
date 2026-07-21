import Image from "next/image";

export default function ShowcaseSection() {
  return (
    <section className="relative overflow-hidden py-40">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(255,107,0,0.12),transparent_35%)]" />

      <div className="container-custom relative">
        {/* Heading */}
        <div className="max-w-5xl">
          <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[var(--color-primary)]">
            Featured Work
          </p>

          <h2 className="text-5xl font-bold leading-[0.9] md:text-7xl lg:text-[6rem]">
            Every Project
            <br />
            Tells A Story.
          </h2>
        </div>

        {/* Images */}
        <div className="relative mt-28 h-[850px]">
          {/* Large Image */}
          <div className="absolute left-0 top-0 w-[65%] overflow-hidden rounded-[36px] border border-white/10">
            <Image
              src="/images/project-1.jpg"
              alt=""
              width={900}
              height={1200}
              className="h-[700px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          {/* Floating Image */}
          <div className="absolute right-0 top-28 w-[34%] overflow-hidden rounded-[30px] border border-white/10 shadow-2xl">
            <Image
              src="/images/project-2.jpg"
              alt=""
              width={700}
              height={900}
              className="h-[380px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          {/* Bottom Card */}
          <div className="absolute bottom-0 right-10 max-w-md rounded-[30px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
            <span className="text-xs uppercase tracking-[0.3em] text-[var(--color-primary)]">
              Modern Design
            </span>

            <h3 className="mt-5 text-3xl font-semibold">
              Spaces Crafted
              <br />
              For Living.
            </h3>

            <p className="mt-6 leading-8 text-zinc-400">
              Every structure is designed with clean geometry, premium
              materials, and timeless architectural language that enhances both
              beauty and functionality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
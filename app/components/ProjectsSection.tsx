import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    image: "/images/project-1.jpg",
    category: "Residential",
    title: "Modern Villa",
  },
  {
    image: "/images/project-2.jpg",
    category: "Commercial",
    title: "Corporate Tower",
  },
  {
    image: "/images/project-3.jpg",
    category: "Interior",
    title: "Luxury Living",
  },
];

export default function ProjectsSection() {
  return (
    <section className="py-32">
      <div className="container-custom">
        <SectionHeading
          badge="Featured Projects"
          title="Crafted With Precision & Passion"
          description="Every project is designed to create a timeless experience by combining architecture, technology and aesthetics."
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              image={project.image}
              category={project.category}
              title={project.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
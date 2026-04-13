import { ArrowUpRight } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/Z1.png";
import project3 from "@/assets/Group 1.png";
const projects = [
  {
    title: "Brand Website ",
    category: "Web Design",
    image: project1,
    description: "A complete visual overhaul for a modern brand presence.",
  },
  {
    title: "Zyfii Driver app",
    category: "App Design",
    image: project2,
    description: "Zyfii is a travel transportation app created for tourists visiting Sri Lanka..",
  },
  {
    title: "Ecommerce for fruit Shop",
    category: "Branding",
    image: project3,
    description: "An eCommerce website created for a fruit shop to sell fresh fruits online.",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 md:px-16 lg:px-24 bg-card">
      <div className="max-w-7xl mx-auto">
        <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground">
          Selected Work
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-5">
                <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground">
                  {project.category}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <h3 className="font-heading text-xl font-semibold">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    size={18}
                    className="text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
                <p className="font-body text-sm text-muted-foreground mt-2">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

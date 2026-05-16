import { getProjects } from "@/sanity/lib/fetch";
import ProjectCard from "@/components/ProjectCard";

export const metadata = {
  title: "Portfolio | Studio",
  description: "View all creative photography and videography projects.",
};

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <div className="pt-32 pb-24 container mx-auto px-6 md:px-12">
      <div className="mb-16 md:mb-24 text-center">
        <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-6 animate-fade-in-up">
          Portfolio
        </h1>
        <p className="text-lg opacity-60 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
          A comprehensive collection of my work, ranging from commercial photography to cinematic storytelling.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {projects.map((project: any, index: number) => (
          <div 
            key={project._id} 
            className="animate-fade-in-up" 
            style={{ animationDelay: `${(index % 3) * 100}ms` }}
          >
            <ProjectCard project={project} priority={index < 4} />
          </div>
        ))}
      </div>
    </div>
  );
}

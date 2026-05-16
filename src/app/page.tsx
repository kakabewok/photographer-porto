import Link from "next/link";
import { getProjects } from "@/sanity/lib/fetch";
import ProjectCard from "@/components/ProjectCard";

export default async function Home() {
  const projects = await getProjects();
  const featuredProjects = projects.slice(0, 4); // Show only top 4 on home

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="object-cover w-full h-full opacity-60 dark:opacity-40"
          >
            <source src="https://cdn.coverr.co/videos/coverr-fashion-model-posing-in-studio-2692/1080p.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/30 dark:bg-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-4 mix-blend-difference text-white">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif tracking-tighter mb-4 animate-fade-in-up">
            Visuals that <br className="hidden md:block" /> speak.
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto opacity-90 animate-fade-in-up animation-delay-200">
            Capturing fleeting moments and translating them into timeless art.
          </p>
        </div>
      </section>

      {/* Selected Works */}
      <section className="py-24 md:py-32 container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif tracking-tight mb-4">Selected Works</h2>
            <p className="text-lg opacity-60 max-w-xl">
              A curated collection of my most recent projects across photography and videography.
            </p>
          </div>
          <Link 
            href="/portfolio" 
            className="group flex items-center gap-2 text-sm uppercase tracking-widest pb-1 border-b border-foreground/30 hover:border-foreground transition-colors"
          >
            View All 
            <span className="transform transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {featuredProjects.map((project: any, index: number) => (
            <ProjectCard 
              key={project._id} 
              project={project} 
              priority={index < 2}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

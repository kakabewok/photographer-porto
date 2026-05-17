import { getProjects, getAbout } from "@/sanity/lib/fetch";
import ProjectCard from "@/components/ProjectCard";
import Image from "next/image";
import { urlForImage } from "@/sanity/lib/image";

export default async function Home() {
  const projects = await getProjects();
  const about = await getAbout();

  const defaultImage = "https://images.unsplash.com/photo-1554046920-90dc20696352?q=80&w=1978&auto=format&fit=crop";
  const profileUrl = about?.profileImage ? urlForImage(about.profileImage) : defaultImage;

  return (
    <div className="w-full">
      {/* About Section */}
      <section id="about" className="pt-32 pb-20 md:pt-48 md:pb-32 container mx-auto px-6 md:px-12 flex flex-col items-center md:items-start text-center md:text-left min-h-[60vh] justify-center">
        <div className="mb-8 w-24 h-24 md:w-32 md:h-32 relative rounded-full overflow-hidden animate-fade-in-up">
          <Image
            src={profileUrl}
            alt={about?.name || "Profile"}
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
            sizes="(max-width: 768px) 96px, 128px"
          />
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-tighter mb-8 animate-fade-in-up animation-delay-100">
          {about?.name || "Studio"}
        </h1>
        <div className="max-w-2xl space-y-6 animate-fade-in-up animation-delay-200">
          <div className="prose dark:prose-invert prose-lg opacity-80 font-light leading-relaxed">
            {about?.bio ? (
              about.bio.split("\n").map((paragraph: string, idx: number) => (
                <p key={idx} className="mb-4">
                  {paragraph}
                </p>
              ))
            ) : (
              <p>Capturing fleeting moments and translating them into timeless art.</p>
            )}
          </div>
          
          <div className="pt-8 flex justify-center md:justify-start gap-8 text-sm uppercase tracking-widest opacity-60">
             <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
             <a href="#" className="hover:opacity-100 transition-opacity">Behance</a>
             <a href="#" className="hover:opacity-100 transition-opacity">Email</a>
          </div>
        </div>
      </section>

      {/* Works Section */}
      <section id="works" className="py-12 md:py-24 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-x-12 md:gap-y-16">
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
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 container mx-auto px-6 md:px-12 flex flex-col items-center text-center border-t border-accent/20">
        <div className="max-w-2xl animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-serif tracking-tighter mb-6">Get in Touch</h2>
          <p className="text-lg opacity-80 font-light mb-12">
            Available for freelance opportunities and creative collaborations.
          </p>
          <a href="mailto:hello@studio.com" className="text-2xl md:text-3xl font-serif hover:opacity-70 transition-opacity block mb-12">
            hello@studio.com
          </a>
          <div className="flex justify-center gap-8 text-sm uppercase tracking-widest opacity-60">
            <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Behance</a>
            <a href="#" className="hover:opacity-100 transition-opacity">LinkedIn</a>
          </div>
        </div>
      </section>
    </div>
  );
}

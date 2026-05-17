import Link from "next/link";
import Image from "next/image";
import { urlForImage } from "@/sanity/lib/image";

interface ProjectCardProps {
  project: any;
  priority?: boolean;
}

export default function ProjectCard({ project, priority = false }: ProjectCardProps) {
  // Demo image fallback if no cover image
  const defaultImage = "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop";
  const imageUrl = project.coverImage ? urlForImage(project.coverImage) : defaultImage;

  return (
    <Link href={`/portfolio/${project.slug}`} className="group block relative overflow-hidden">
      <div className="relative aspect-[3/4] sm:aspect-square md:aspect-[4/5] w-full overflow-hidden bg-accent">
        <Image
          src={imageUrl}
          alt={project.title}
          fill
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <span className="text-white text-sm uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            View Project
          </span>
        </div>
      </div>
      <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div>
          <h3 className="font-serif text-xl tracking-wide">{project.title}</h3>
          <p className="text-sm opacity-60 capitalize mt-1">{project.type}</p>
        </div>
      </div>
    </Link>
  );
}

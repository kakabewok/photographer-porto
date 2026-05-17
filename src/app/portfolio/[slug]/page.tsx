import { getProjectBySlug, getProjects } from "@/sanity/lib/fetch";
import { notFound } from "next/navigation";
import { urlForImage } from "@/sanity/lib/image";
import ProjectGallery from "@/components/ProjectGallery";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project: any) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const project = await getProjectBySlug(resolvedParams.slug);
  if (!project) return { title: "Not Found" };
  
  return {
    title: `${project.title} | Studio`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const project = await getProjectBySlug(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  // Determine Hero Media (first item in media[] or fallback to coverImage)
  const defaultImage = "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop";
  const heroMedia = project.media && project.media.length > 0 
    ? project.media[0] 
    : {
        type: project.type === "video" ? "video" : "image",
        videoUrl: project.videoUrl,
        image: project.coverImage,
        _fallbackUrl: project.coverImage ? urlForImage(project.coverImage) : defaultImage
      };

  // Determine Gallery Media (all items except the first one if we use it as Hero)
  // Wait, prompt says: "Media Gallery (ALL media) - Display ALL items from media[]"
  // If ALL means ALL, we just use project.media.
  const galleryMedia = project.media || [];

  return (
    <article className="pb-24 pt-32 md:pt-40 container mx-auto px-6 md:px-12">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        
        {/* Left Side: Info */}
        <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit">
          <p className="text-sm uppercase tracking-widest opacity-60 mb-6">
            {project.category?.title || project.type}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight mb-8 animate-fade-in-up">
            {project.title}
          </h1>
          {project.description && (
            <p className="text-lg font-light opacity-80 leading-relaxed animate-fade-in-up animation-delay-200">
              {project.description}
            </p>
          )}
        </div>

        {/* Right Side: Media (Hero + Gallery) */}
        <div className="lg:w-2/3">
          <ProjectGallery mediaList={project.media && project.media.length > 0 ? project.media : [heroMedia]} />
        </div>
      </div>
    </article>
  );
}

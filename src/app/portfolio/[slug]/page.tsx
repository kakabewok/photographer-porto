import { getProjectBySlug, getProjects } from "@/sanity/lib/fetch";
import { notFound } from "next/navigation";
import { urlForImage } from "@/sanity/lib/image";
import MediaRenderer from "@/components/MediaRenderer";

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
    <article className="pb-24">
      {/* Hero Header */}
      <header className="pt-32 pb-16 md:pt-40 md:pb-24 container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-widest opacity-60 mb-6">
            {project.category?.title || project.type}
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif tracking-tight mb-8 animate-fade-in-up">
            {project.title}
          </h1>
          {project.description && (
            <p className="text-lg md:text-xl font-light opacity-80 leading-relaxed max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
              {project.description}
            </p>
          )}
        </div>
      </header>

      {/* Hero Media */}
      <div className="w-full max-w-[1920px] mx-auto px-4 md:px-8 mb-16 md:mb-32 animate-fade-in-up animation-delay-200">
        <MediaRenderer media={heroMedia} priority={true} isHero={true} />
      </div>

      {/* Media Gallery (ALL media) */}
      {galleryMedia.length > 0 && (
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {galleryMedia.map((mediaItem: any, idx: number) => (
              <div 
                key={idx} 
                className="animate-fade-in-up"
                style={{ animationDelay: `${(idx % 3) * 100}ms` }}
              >
                <MediaRenderer media={mediaItem} />
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

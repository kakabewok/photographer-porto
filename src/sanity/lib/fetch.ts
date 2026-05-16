import { client } from "./client";
import { getProjectsQuery, getProjectBySlugQuery, getAboutQuery } from "./queries";

// Demo Data Fallback
const demoProjects = [
  {
    _id: "demo-1",
    title: "Urban Architecture",
    slug: "urban-architecture",
    type: "photo",
    description: "A study of modern urban spaces and brutalist architecture.",
    category: { title: "Architecture" },
    coverImage: null,
    media: [
      {
        type: "image",
        image: null, // Fallbacks will use a URL string in components
        alt: "Modern building facade",
        _fallbackUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
      },
      {
        type: "image",
        image: null,
        alt: "Concrete brutalist structure",
        _fallbackUrl: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1955&auto=format&fit=crop",
      },
      {
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        alt: "Architecture tour video",
      }
    ],
  },
  {
    _id: "demo-2",
    title: "Ocean Whisper",
    slug: "ocean-whisper",
    type: "video",
    description: "Cinematic short film about the power of the sea.",
    category: { title: "Short Film" },
    coverImage: null,
    media: [
      {
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw", // Me at the zoo
        alt: "Ocean Whisper Trailer",
      },
      {
        type: "image",
        image: null,
        alt: "Behind the scenes 1",
        _fallbackUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop",
      }
    ],
  },
  {
    _id: "demo-3",
    title: "Neon Nights",
    slug: "neon-nights",
    type: "photo",
    description: "Cyberpunk inspired street photography in Tokyo.",
    category: { title: "Street" },
    coverImage: null,
    media: [
      {
        type: "image",
        image: null,
        alt: "Neon street",
        _fallbackUrl: "https://images.unsplash.com/photo-1554200876-56c2f25224fa?q=80&w=2070&auto=format&fit=crop",
      },
      {
        type: "image",
        image: null,
        alt: "Night market",
        _fallbackUrl: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=2156&auto=format&fit=crop",
      }
    ]
  }
];

const demoAbout = {
  name: "John Doe",
  bio: "Creative photographer & videographer specializing in minimalist and elegant visual storytelling. With over a decade of experience in fashion, architecture, and documentary.",
  profileImage: null,
};

export async function getProjects() {
  try {
    const projects = await client.fetch(getProjectsQuery);
    if (!projects || projects.length === 0) return demoProjects;
    return projects;
  } catch (error) {
    console.error("Failed to fetch projects, using demo data", error);
    return demoProjects;
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    const project = await client.fetch(getProjectBySlugQuery, { slug });
    if (!project) return demoProjects.find(p => p.slug === slug) || null;
    
    // Fallback if media is empty but legacy images exist
    if ((!project.media || project.media.length === 0) && project.images) {
      project.media = project.images.map((img: any) => ({
        type: "image",
        image: img,
      }));
    }
    // Fallback if legacy video exists
    if ((!project.media || project.media.length === 0) && project.videoUrl) {
      project.media = [{
        type: "video",
        videoUrl: project.videoUrl,
      }];
    }

    return project;
  } catch (error) {
    console.error("Failed to fetch project, using demo data", error);
    return demoProjects.find(p => p.slug === slug) || null;
  }
}

export async function getAbout() {
  try {
    const about = await client.fetch(getAboutQuery);
    if (!about) return demoAbout;
    return about;
  } catch (error) {
    console.error("Failed to fetch about info, using demo data", error);
    return demoAbout;
  }
}

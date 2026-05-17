"use client";

import Image from "next/image";
import { urlForImage } from "@/sanity/lib/image";
import VideoPlayer from "./VideoPlayer";

interface MediaItem {
  type: string;
  image?: any;
  videoUrl?: string;
  alt?: string;
  _fallbackUrl?: string; // For demo data
}

interface MediaRendererProps {
  media: MediaItem;
  priority?: boolean;
  isHero?: boolean;
}

export default function MediaRenderer({ media, priority = false, isHero = false }: MediaRendererProps) {
  if (media.type === "video" && media.videoUrl) {
    return (
      <div className={isHero ? "w-full aspect-video md:aspect-[21/9] bg-black relative overflow-hidden" : "w-full aspect-video md:aspect-[4/3] bg-accent relative rounded-sm overflow-hidden"}>
        <VideoPlayer url={media.videoUrl} />
      </div>
    );
  }

  if (media.type === "image") {
    const imageUrl = media.image 
      ? urlForImage(media.image) 
      : (media._fallbackUrl || "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop");
    
    return (
      <div 
        className={isHero ? "w-full aspect-video md:aspect-[21/9] bg-accent relative overflow-hidden group cursor-pointer" : "w-full aspect-[4/5] md:aspect-[3/4] bg-accent relative overflow-hidden group cursor-pointer rounded-sm"}
      >
        <Image
          src={imageUrl}
          alt={media.alt || "Project Media"}
          fill
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes={isHero ? "100vw" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
        />
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
           <span className="text-white text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">View</span>
        </div>
      </div>
    );
  }

  return null;
}

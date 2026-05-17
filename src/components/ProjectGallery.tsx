"use client";

import { useState } from "react";
import MediaRenderer from "./MediaRenderer";
import LightboxModal from "./LightboxModal";

interface ProjectGalleryProps {
  mediaList: any[];
}

export default function ProjectGallery({ mediaList }: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!mediaList || mediaList.length === 0) return null;

  const heroMedia = mediaList[0];
  const galleryMedia = mediaList.slice(1);
  
  // Filter only images for the lightbox
  const images = mediaList.filter(m => m.type === "image");

  const handleMediaClick = (mediaItem: any) => {
    if (mediaItem.type !== "image") return;
    const index = images.findIndex(img => img === mediaItem);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  return (
    <>
      <div className="flex flex-col gap-8 md:gap-12">
        <div 
          className="animate-fade-in-up animation-delay-200 w-full"
          onClick={() => handleMediaClick(heroMedia)}
        >
          <MediaRenderer media={heroMedia} priority={true} isHero={true} />
        </div>

        {galleryMedia.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
            {galleryMedia.map((mediaItem: any, idx: number) => (
              <div 
                key={idx} 
                className="animate-fade-in-up w-full"
                style={{ animationDelay: `${((idx % 3) + 1) * 100}ms` }}
                onClick={() => handleMediaClick(mediaItem)}
              >
                <MediaRenderer media={mediaItem} />
              </div>
            ))}
          </div>
        )}
      </div>

      <LightboxModal 
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        images={images}
        initialIndex={lightboxIndex || 0}
      />
    </>
  );
}

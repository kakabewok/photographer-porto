"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false }) as any;

interface VideoPlayerProps {
  url: string;
}

export default function VideoPlayer({ url }: VideoPlayerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full aspect-video bg-accent animate-pulse" />;

  return (
    <div className="w-full aspect-video relative bg-black">
      <ReactPlayer
        url={url}
        width="100%"
        height="100%"
        light={true} // Lazy load thumbnail
        controls={true}
        playing={true}
      />
    </div>
  );
}

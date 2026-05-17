"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { urlForImage } from "@/sanity/lib/image";

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: any[];
  initialIndex: number;
}

export default function LightboxModal({ isOpen, onClose, images, initialIndex }: LightboxModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  // Sync index when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
    }
  }, [initialIndex, isOpen]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "ArrowLeft") goToPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, goToNext, goToPrev]);

  return (
    <AnimatePresence>
      {isOpen && images.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center select-none"
          onClick={onClose}
        >
          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-[101] bg-gradient-to-b from-black/50 to-transparent">
            <div className="text-white/70 font-mono text-sm tracking-widest">
              {currentIndex + 1} / {images.length}
            </div>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white transition-colors"
            >
              <X size={32} />
            </button>
          </div>

          {/* Prev Button */}
          {images.length > 1 && (
            <button
              className="absolute left-4 md:left-8 text-white/50 hover:text-white transition-colors z-[101] p-4 hidden md:block"
              onClick={(e) => { e.stopPropagation(); goToPrev(); }}
            >
              <ChevronLeft size={48} strokeWidth={1} />
            </button>
          )}

          {/* Image Container */}
          <div 
            className="relative w-full h-full max-w-[100vw] max-h-[100vh] flex items-center justify-center cursor-default"
            onClick={(e) => e.stopPropagation()} // Prevent close on image click
            onTouchStart={(e) => {
               const touch = e.changedTouches[0];
               (window as any)._touchStartX = touch.clientX;
            }}
            onTouchEnd={(e) => {
               const touch = e.changedTouches[0];
               const endX = touch.clientX;
               const startX = (window as any)._touchStartX;
               if (startX && startX - endX > 50) goToNext(); // swipe left
               if (startX && endX - startX > 50) goToPrev(); // swipe right
               (window as any)._touchStartX = null;
            }}
          >
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative w-full h-full md:w-[90vw] md:h-[90vh]"
            >
              <Image
                src={images[currentIndex].image 
                  ? urlForImage(images[currentIndex].image) 
                  : (images[currentIndex]._fallbackUrl || "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop")
                }
                alt={images[currentIndex].alt || "Fullscreen Media"}
                fill
                className="object-contain"
                sizes="100vw"
                quality={100}
                priority
              />
            </motion.div>
          </div>

          {/* Next Button */}
          {images.length > 1 && (
            <button
              className="absolute right-4 md:right-8 text-white/50 hover:text-white transition-colors z-[101] p-4 hidden md:block"
              onClick={(e) => { e.stopPropagation(); goToNext(); }}
            >
              <ChevronRight size={48} strokeWidth={1} />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

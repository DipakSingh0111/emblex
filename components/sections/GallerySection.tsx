"use client";

import { useState } from "react";
import Image from "next/image";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FadeInUp } from "../ui/MotionPrimitives";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
}

export interface GallerySectionProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  items: GalleryItem[];
}

export default function GallerySection({
  titlePrefix,
  titleHighlight,
  description,
  items,
}: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem =
    selectedIndex !== null ? items[selectedIndex] : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + items.length) % items.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % items.length);
  };

  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <FadeInUp>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#083b26] tracking-tight">
              {titlePrefix}{" "}
              <span className="text-[#dca124] italic">{titleHighlight}</span>
            </h2>
            <div className="w-16 h-[2px] bg-[#dca124] mx-auto my-3" />
            <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
              {description}
            </p>
          </div>
        </FadeInUp>

        <FadeInUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-xs border border-[#f1ece1] cursor-pointer text-left"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </button>
            ))}
          </div>
        </FadeInUp>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close image"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <FiX className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous image"
            className="absolute left-4 sm:left-8 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <FiChevronLeft className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl h-[70vh] rounded-xl overflow-hidden"
          >
            <Image
              src={selectedItem.src}
              alt={selectedItem.alt}
              fill
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next image"
            className="absolute right-4 sm:right-8 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <FiChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </main>
  );
}

"use client";

import { useState, useEffect } from "react";
import { FaStar, FaQuoteRight } from "react-icons/fa6";

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  initials: string;
  rating: number;
  quote: string;
}

export interface TestimonialsProps {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  items: TestimonialItem[];
}

export default function Testimonials({
  eyebrow,
  titlePrefix,
  titleHighlight,
  items,
}: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const visibleCount = isMobile ? 1 : 3;
  const maxIndex = Math.max(0, items.length - visibleCount);
  const safeIndex = Math.min(activeIndex, maxIndex);

  useEffect(() => {
    if (maxIndex <= 0) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [maxIndex]);

  const dotsCount = maxIndex + 1;
  const stepPercent = isMobile ? 100 : 100 / 3;

  return (
    <section id="testimonials" className="py-6 md:py-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-[0.14em] text-[#083b26] uppercase">
            {eyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#083b26] tracking-tight">
            {titlePrefix}{" "}
            <span className="text-[#dca124] italic">{titleHighlight}</span>
          </h2>
        </div>

        {/* Single-Card-Step Slider Viewport */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out -mx-3"
            style={{
              transform: `translateX(-${safeIndex * stepPercent}%)`,
            }}
          >
            {items.map((item) => (
              <div
                key={item.id}
                className="w-full md:w-1/3 shrink-0 px-3"
              >
                <div className="h-full bg-[#fdfbf7] rounded-xl p-6 border border-[#f1ece1] shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="w-13 h-13 rounded-full bg-[#083b26] text-white font-bold text-sm flex items-center justify-center shrink-0">
                          {item.initials}
                        </div>
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-[#083b26]">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#6b7280]">{item.role}</p>
                          <div className="flex items-center gap-1 mt-1">
                            {Array.from({ length: item.rating }).map((_, idx) => (
                              <FaStar
                                key={idx}
                                className="w-3.5 h-3.5 text-[#e6a817]"
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <FaQuoteRight className="w-6 h-6 text-[#d6dbd7] shrink-0" />
                    </div>

                    <p className="mt-4 text-xs sm:text-[13px] text-[#374151] leading-relaxed">
                      {item.quote}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {Array.from({ length: dotsCount }).map((_, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                className={`cursor-pointer transition-all flex items-center justify-center ${
                  isActive
                    ? "w-4 h-4 rounded-full border-2 border-[#083b26]"
                    : "w-2 h-2 rounded-full bg-[#c5cbc7] hover:bg-[#083b26]/60"
                }`}
              >
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#083b26]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

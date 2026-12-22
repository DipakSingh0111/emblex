import { FaStar, FaQuoteRight } from "react-icons/fa6";
import type { TestimonialItem } from "./Testimonials";
import { FadeInUp } from "../ui/MotionPrimitives";

export interface TestimonialsGridSectionProps {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  items: TestimonialItem[];
}

export default function TestimonialsGridSection({
  eyebrow,
  titlePrefix,
  titleHighlight,
  items,
}: TestimonialsGridSectionProps) {
  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <FadeInUp>
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[0.14em] text-[#083b26] uppercase">
              {eyebrow}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#083b26] tracking-tight">
              {titlePrefix}{" "}
              <span className="text-[#dca124] italic">{titleHighlight}</span>
            </h2>
          </div>
        </FadeInUp>

        <FadeInUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-[#fdfbf7] rounded-xl p-6 border border-[#f1ece1] shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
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
            ))}
          </div>
        </FadeInUp>
      </div>
    </main>
  );
}

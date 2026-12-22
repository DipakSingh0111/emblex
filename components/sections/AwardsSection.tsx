import Image from "next/image";
import { FaTrophy } from "react-icons/fa6";
import { FadeInUp } from "../ui/MotionPrimitives";

export interface AwardItem {
  id: string;
  title: string;
  year: string;
  image: string;
}

export interface AwardsSectionProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  items: AwardItem[];
}

export default function AwardsSection({
  titlePrefix,
  titleHighlight,
  description,
  items,
}: AwardsSectionProps) {
  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <FadeInUp>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#fdf6e4] text-[#dca124] mb-3">
              <FaTrophy className="w-6 h-6" />
            </div>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((award) => (
              <div
                key={award.id}
                className="bg-white rounded-xl p-6 border border-[#ece8df] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_28px_rgba(8,59,38,0.08)] transition-all text-center flex flex-col items-center"
              >
                <div className="relative w-full h-56 mb-4 rounded-xl overflow-hidden bg-[#f9fafb]">
                  <Image
                    src={award.image}
                    alt={award.title}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <svg
                    className="w-5 h-10 text-[#d4a438] shrink-0"
                    viewBox="0 0 24 48"
                    fill="currentColor"
                  >
                    <path d="M18 44C10 38 6 28 8 16c1-6 4-10 8-13-2 5-3 10-2 16 1 8 4 15 8 21l-4 4z" />
                  </svg>
                  <h3 className="text-base font-bold text-[#083b26] leading-snug">
                    {award.title}
                  </h3>
                  <svg
                    className="w-5 h-10 text-[#d4a438] shrink-0 scale-x-[-1]"
                    viewBox="0 0 24 48"
                    fill="currentColor"
                  >
                    <path d="M18 44C10 38 6 28 8 16c1-6 4-10 8-13-2 5-3 10-2 16 1 8 4 15 8 21l-4 4z" />
                  </svg>
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6b7280]">
                  <span className="w-8 h-[1px] bg-[#cbd5e1]" />
                  <span>{award.year}</span>
                  <span className="w-8 h-[1px] bg-[#cbd5e1]" />
                </div>
              </div>
            ))}
          </div>
        </FadeInUp>
      </div>
    </main>
  );
}

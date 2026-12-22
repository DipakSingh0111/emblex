import { FadeInUp } from "./MotionPrimitives";

export interface PolicyItem {
  title: string;
  body: string;
}

export interface PolicySectionProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  lastUpdated: string;
  sections: PolicyItem[];
}

export default function PolicySection({
  titlePrefix,
  titleHighlight,
  description,
  lastUpdated,
  sections,
}: PolicySectionProps) {
  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <FadeInUp>
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#083b26] tracking-tight">
              {titlePrefix}{" "}
              <span className="text-[#dca124] italic">{titleHighlight}</span>
            </h2>
            <div className="w-16 h-[2px] bg-[#dca124] mx-auto my-3" />
            <p className="text-xs sm:text-sm text-[#4b5563] max-w-xl mx-auto leading-relaxed">
              {description}
            </p>
          </div>
        </FadeInUp>

        <FadeInUp>
          <div className="divide-y divide-[#e5e7eb]">
            {sections.map((sec) => (
              <div key={sec.title} className="py-5">
                <h3 className="text-base sm:text-lg font-bold text-[#083b26] mb-1.5">
                  {sec.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-[#f3f4f6] rounded-lg py-3.5 px-6 text-center text-xs sm:text-sm text-[#1f2937]">
            <span className="font-bold">Last Updated:</span> {lastUpdated}
          </div>
        </FadeInUp>
      </div>
    </main>
  );
}

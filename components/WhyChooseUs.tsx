import Image from "next/image";
import {
  LuUsers,
  LuClipboardCheck,
  LuShieldCheck,
  LuHeadphones,
} from "react-icons/lu";

export interface WhyChooseFeature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface WhyChooseUsProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleLine2Highlight: string;
  description: string;
  image: string;
  imageAlt: string;
  features: WhyChooseFeature[];
}

function FeatureIcon({ type }: { type: string }) {
  const cls = "w-9 h-9 text-[#083b26] shrink-0 stroke-[1.75]";
  switch (type) {
    case "guidance":
      return <LuUsers className={cls} />;
    case "transparent":
      return <LuClipboardCheck className={cls} />;
    case "secure":
      return <LuShieldCheck className={cls} />;
    case "support":
      return <LuHeadphones className={cls} />;
    default:
      return null;
  }
}

export default function WhyChooseUs({
  eyebrow,
  titleLine1,
  titleLine2Prefix,
  titleLine2Highlight,
  description,
  image,
  imageAlt,
  features,
}: WhyChooseUsProps) {
  return (
    <section id="why-choose-us" className="py-6 md:py-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Image */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[480px] aspect-square">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-contain scale-110"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="text-xs font-bold tracking-[0.14em] text-[#083b26] uppercase">
              {eyebrow}
            </span>
            <span className="flex items-center">
              <span className="w-12 h-[1.5px] bg-[#d9a633]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#d9a633]" />
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#083b26] leading-tight tracking-tight">
            {titleLine1}
            <br />
            {titleLine2Prefix}{" "}
            <span className="text-[#dca124] italic">{titleLine2Highlight}</span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm text-[#4b5563] leading-relaxed max-w-xl">
            {description}
          </p>

          {/* 2x2 Features Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
            {features.map((feature) => (
              <div key={feature.id} className="flex items-start gap-4">
                <FeatureIcon type={feature.icon} />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#083b26] mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-[#4b5563] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { FiGlobe } from "react-icons/fi";
import { FaLandmark, FaPlane, FaPassport } from "react-icons/fa6";

export interface AboutFeature {
  id: string;
  icon: string;
  label: string;
}

export interface AboutSectionProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleLine2Highlight: string;
  description: string;
  statsCount: string;
  statsLabel: string;
  badgeText: string;
  leftImage: string;
  rightImage: string;
  features: AboutFeature[];
}

function AboutFeatureIcon({ type }: { type: string }) {
  const cls = "w-6 h-6 text-[#083b26]";
  switch (type) {
    case "globe":
      return <FiGlobe className={cls} />;
    case "landmark":
      return <FaLandmark className={cls} />;
    case "plane":
      return <FaPlane className={cls} />;
    case "passport":
      return <FaPassport className={cls} />;
    default:
      return null;
  }
}

export default function AboutSection({
  eyebrow,
  titleLine1,
  titleLine2Prefix,
  titleLine2Highlight,
  description,
  statsCount,
  statsLabel,
  badgeText,
  leftImage,
  rightImage,
  features,
}: AboutSectionProps) {
  const avatars = ["AK", "PS", "RR", "BS"];

  return (
    <section id="about" className="py-6 md:py-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-6">
          <span className="inline-block border border-[#c7a550] text-[#083b26] rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
            {eyebrow}
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#083b26] leading-tight tracking-tight">
            {titleLine1}
            <br />
            {titleLine2Prefix}{" "}
            <span className="text-[#dca124] italic">{titleLine2Highlight}</span>
          </h2>

          <div className="mt-3 flex items-center">
            <span className="w-20 h-[1.5px] bg-[#d9a633]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#d9a633]" />
          </div>

          <p className="mt-4 text-xs sm:text-sm text-[#4b5563] leading-relaxed max-w-xl">
            {description}
          </p>

          {/* 10K+ Stats Row */}
          <div className="mt-6 flex flex-wrap items-center gap-4 pb-6 border-b border-[#eee9df]">
            <div className="flex items-center -space-x-2.5">
              {avatars.map((init) => (
                <div
                  key={init}
                  className="w-10 h-10 rounded-full bg-[#083b26] text-white text-xs font-bold flex items-center justify-center border-2 border-white shadow-xs"
                >
                  {init}
                </div>
              ))}
              <div className="w-10 h-10 rounded-full bg-[#c99e36] text-white text-xs font-extrabold flex items-center justify-center border-2 border-white shadow-xs">
                {statsCount}
              </div>
            </div>

            <div className="h-8 w-[1px] bg-[#d1d5db] hidden sm:block" />

            <p className="text-xs sm:text-sm font-bold text-[#083b26] max-w-[180px] leading-snug">
              {statsLabel}
            </p>
          </div>

          {/* 2x2 Features Grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feat) => (
              <div key={feat.id} className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-lg bg-[#f4efe4] flex items-center justify-center shrink-0">
                  <AboutFeatureIcon type={feat.icon} />
                </div>
                <span className="text-xs sm:text-[13px] font-bold text-[#083b26]">
                  {feat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Images + Award Badge */}
        <div className="lg:col-span-6 relative py-4">
          <div className="grid grid-cols-2 gap-4 items-start">
            {/* Left Taller Image with Floating Gold Top-Left Arc */}
            <div className="relative">
              <span
                className="pointer-events-none absolute -top-3 -left-3 w-36 h-48 border-t-[2.5px] border-l-[2.5px] border-[#d9a633] rounded-tl-[52px]"
                aria-hidden="true"
              />
              <div className="relative h-[340px] sm:h-[390px] rounded-tl-[46px] rounded-bl-[24px] rounded-tr-xl rounded-br-xl overflow-hidden shadow-md">
                <Image
                  src={leftImage}
                  alt="Embassy and consular services"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Image with Floating Gold Bottom-Right Arc */}
            <div className="relative mt-16">
              <span
                className="pointer-events-none absolute -bottom-3 -right-3 w-36 h-48 border-b-[2.5px] border-r-[2.5px] border-[#d9a633] rounded-br-[52px]"
                aria-hidden="true"
              />
              <div className="relative h-[280px] sm:h-[320px] rounded-tr-[46px] rounded-br-[46px] rounded-tl-xl rounded-bl-xl overflow-hidden shadow-md">
                <Image
                  src={rightImage}
                  alt="Embassy building"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Floating Circular Award Badge with Curved Text */}
          <div className="absolute top-1 left-1/2 -translate-x-1/4 w-28 h-28 rounded-full bg-[#083b26] text-white border-[5px] border-white shadow-xl flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-full h-full">
              <defs>
                <path
                  id="awardTopArc"
                  d="M 20,60 A 40,40 0 1,1 100,60"
                />
                <path
                  id="awardBottomArc"
                  d="M 22,64 A 38,38 0 0,0 98,64"
                />
              </defs>
              <text
                fill="#ffffff"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="2.2"
              >
                <textPath
                  href="#awardTopArc"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  AWARD WINNING
                </textPath>
              </text>
              <text
                fill="#ffffff"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="2.5"
              >
                <textPath
                  href="#awardBottomArc"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  AGENCY
                </textPath>
              </text>
              <circle cx="18" cy="62" r="2.2" fill="#ecc863" />
              <circle cx="102" cy="62" r="2.2" fill="#ecc863" />
            </svg>
            <FaLandmark className="absolute w-7 h-7 text-[#ecc863]" />
          </div>
        </div>
      </div>
    </section>
  );
}

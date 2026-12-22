import Link from "next/link";
import {
  FaPassport,
  FaGraduationCap,
  FaBriefcase,
  FaHandshake,
  FaUsers,
  FaPlane,
  FaHeartPulse,
} from "react-icons/fa6";
import { LuCalendarClock } from "react-icons/lu";
import { FiArrowRight } from "react-icons/fi";

export interface OurServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  href: string;
}

export interface OurServicesProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleLine2Highlight: string;
  description: string;
  items: OurServiceItem[];
}

function ServiceIcon({ type }: { type: string }) {
  const cls = "w-6 h-6 text-white";
  switch (type) {
    case "tourist":
      return <FaPassport className={cls} />;
    case "student":
      return <FaGraduationCap className={cls} />;
    case "work":
      return <FaBriefcase className={cls} />;
    case "business":
      return <FaHandshake className={cls} />;
    case "family":
      return <FaUsers className={cls} />;
    case "transit":
      return <FaPlane className={cls} />;
    case "medical":
      return <FaHeartPulse className={cls} />;
    case "extension":
      return <LuCalendarClock className={cls} />;
    default:
      return null;
  }
}

export default function OurServices({
  eyebrow,
  titleLine1,
  titleLine2Prefix,
  titleLine2Highlight,
  description,
  items,
}: OurServicesProps) {
  return (
    <section id="services" className="py-6 md:py-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d9a633]" />
              <span className="w-12 h-[1.5px] bg-[#d9a633]" />
            </span>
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

          <p className="mt-4 text-xs sm:text-sm text-[#4b5563] leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        {/* 4x2 Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/services/${item.title.toLowerCase().trim().replace(/\s+/g, "-")}`}
              className="group relative bg-[#fdfbf7] hover:bg-white rounded-xl p-5 border border-[#f1ece1] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_28px_rgba(8,59,38,0.08)] transition-all duration-300 flex items-start gap-4 overflow-hidden"
            >
              {/* Top-right tapered gold corner accent */}
              <svg
                className="pointer-events-none absolute top-0 right-0 w-16 h-12"
                viewBox="0 0 64 48"
                fill="none"
              >
                <path
                  d="M0 0 H52 C58.627 0 64 5.373 64 12 V34 C61 20 52 8 36 4 C22 1 10 0 0 0 Z"
                  fill="#dca124"
                />
              </svg>

              {/* Left Dark Green Icon Box */}
              <div className="w-12 h-12 rounded-lg bg-[#063b25] flex items-center justify-center shrink-0 mt-1 shadow-xs">
                <ServiceIcon type={item.icon} />
              </div>

              {/* Right Content */}
              <div className="flex flex-col min-w-0">
                <h3 className="text-base font-bold text-[#14221b] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#4b5563] leading-relaxed mb-3">
                  {item.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14221b] group-hover:text-[#063b25] w-fit">
                  <span className="border-b border-[#9ca3af] pb-0.5">
                    Read More
                  </span>
                  <FiArrowRight className="w-3.5 h-3.5 text-[#dca124] group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

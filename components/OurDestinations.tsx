import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";

export interface DestinationItem {
  id: string;
  country: string;
  flag: string;
  visas: string[];
}

export interface OurDestinationsProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleLine2Highlight: string;
  cta: {
    label: string;
    href: string;
  };
  items: DestinationItem[];
}

function CountryFlag({ code }: { code: string }) {
  switch (code) {
    case "ca":
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full">
          <rect width="48" height="48" fill="#ffffff" />
          <rect width="12" height="48" x="0" fill="#d80621" />
          <rect width="12" height="48" x="36" fill="#d80621" />
          <path
            d="M24 11l2.2 4.5 4.3-1.2-1.5 4.2 3.8 1.5-1.3 2 2.5 2-4.8.8.7 3.2-4.4-1v5h-3v-5l-4.4 1 .7-3.2-4.8-.8 2.5-2-1.3-2 3.8-1.5-1.5-4.2 4.3 1.2z"
            fill="#d80621"
          />
        </svg>
      );
    case "bd":
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full">
          <rect width="48" height="48" fill="#006a4e" />
          <circle cx="22" cy="24" r="11" fill="#f42a41" />
        </svg>
      );
    case "au":
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full">
          <rect width="48" height="48" fill="#00008b" />
          <path d="M0 0L24 24M24 0L0 24" stroke="#ffffff" strokeWidth="4" />
          <path d="M0 0L24 24M24 0L0 24" stroke="#ff0000" strokeWidth="2" />
          <path d="M12 0v24M0 12h24" stroke="#ffffff" strokeWidth="6" />
          <path d="M12 0v24M0 12h24" stroke="#ff0000" strokeWidth="3.5" />
          <circle cx="12" cy="34" r="3.5" fill="#ffffff" />
          <circle cx="36" cy="14" r="2" fill="#ffffff" />
          <circle cx="40" cy="24" r="2" fill="#ffffff" />
          <circle cx="34" cy="32" r="2" fill="#ffffff" />
          <circle cx="36" cy="39" r="1.5" fill="#ffffff" />
        </svg>
      );
    case "uk":
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full">
          <rect width="48" height="48" fill="#012169" />
          <path d="M0 0L48 48M48 0L0 48" stroke="#ffffff" strokeWidth="8" />
          <path d="M0 0L48 48M48 0L0 48" stroke="#c8102e" strokeWidth="4" />
          <path d="M24 0v48M0 24h48" stroke="#ffffff" strokeWidth="12" />
          <path d="M24 0v48M0 24h48" stroke="#c8102e" strokeWidth="7" />
        </svg>
      );
    default:
      return null;
  }
}

export default function OurDestinations({
  eyebrow,
  titleLine1,
  titleLine2Prefix,
  titleLine2Highlight,
  cta,
  items,
}: OurDestinationsProps) {
  return (
    <section id="destinations" className="py-6 md:py-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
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
          </div>

          <Link
            href={cta.href}
            className="inline-flex items-center gap-2 bg-[#063b25] hover:bg-[#084d31] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full shadow-xs transition-colors w-fit shrink-0"
          >
            <span>{cta.label}</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4 Destination Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/destinations/${item.country.toLowerCase().trim().replace(/\s+/g, "-")}`}
              className="block relative bg-[#fdfbf7] hover:bg-white rounded-xl p-6 border border-[#f1ece1] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_28px_rgba(8,59,38,0.08)] transition-all duration-300 overflow-hidden"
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

              {/* Circular Flag */}
              <div className="w-11 h-11 rounded-full overflow-hidden shadow-xs border border-gray-200">
                <CountryFlag code={item.flag} />
              </div>

              <h3 className="text-lg font-bold text-[#083b26] mt-4 mb-3">
                {item.country}
              </h3>

              <ul className="divide-y divide-[#eee9df]">
                {item.visas.map((visa) => (
                  <li
                    key={visa}
                    className="py-2.5 first:pt-1 last:pb-0 flex items-center gap-2.5 text-xs sm:text-[13px] text-[#374151] font-medium"
                  >
                    <FiCheck className="w-3.5 h-3.5 text-[#063b25] shrink-0 stroke-[2.5]" />
                    <span>{visa}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

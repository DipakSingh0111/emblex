import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export interface CtaBannerProps {
  line1: string;
  line2Prefix: string;
  line2Highlight: string;
  line2Suffix: string;
  cta: {
    label: string;
    href: string;
  };
}

export default function CtaBanner({
  line1,
  line2Prefix,
  line2Highlight,
  line2Suffix,
  cta,
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#053924] text-white py-12 px-4 sm:px-6 lg:px-8">
      {/* Subtle curved green background shapes on the right */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full bg-[#094a2f]/60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-24 -bottom-32 w-[340px] h-[340px] rounded-full bg-[#07422a]/70"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-normal leading-snug tracking-tight text-white/95">
            {line1}
            <br />
            <span className="font-bold text-white">
              {line2Prefix}{" "}
              <span className="text-[#e9b949] italic">{line2Highlight}</span>{" "}
              {line2Suffix}
            </span>
          </h2>

          <div className="mt-4 flex items-center">
            <span className="w-24 h-[1.5px] bg-[#d9a633]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#d9a633]" />
          </div>
        </div>

        <Link
          href={cta.href}
          className="inline-flex items-center gap-2 bg-linear-to-b from-[#f5d778] to-[#dfae3f] hover:from-[#f8df8d] hover:to-[#e6b94c] text-[#14221b] font-bold text-sm px-7 py-3 rounded-md shadow-md transition-all w-fit shrink-0"
        >
          <span>{cta.label}</span>
          <FiArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export interface HeroSectionProps {
  backgroundImage: string;
  backgroundAlt: string;
  titlePrefix: string;
  titleMain: string;
  titleHighlight: string;
  titleSuffix: string;
  services: string[];
  description: string;
  cta: {
    label: string;
    href: string;
  };
}

function GlobeDome() {
  return (
    <div className="relative mx-auto mb-1 h-[92px] w-[280px] sm:h-[104px] sm:w-[320px]">
      <svg
        viewBox="0 0 340 130"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M18 124C62 18 278 18 322 124"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.15"
        />
        <path
          d="M48 124C86 28 254 28 292 124"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.05"
        />
        <path
          d="M82 124C110 40 230 40 258 124"
          stroke="rgba(255,255,255,0.36)"
          strokeWidth="0.95"
        />
        <path
          d="M118 124C132 50 208 50 222 124"
          stroke="rgba(255,255,255,0.32)"
          strokeWidth="0.9"
        />
        <path
          d="M170 24V124"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="0.85"
        />
        <path
          d="M46 92H294"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="0.9"
        />
        <path
          d="M78 62H262"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="0.85"
        />
        <path
          d="M122 38H218"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="0.8"
        />
      </svg>

      <div className="absolute left-1/2 top-[34px] -translate-x-1/2 text-[#efc75c] sm:top-[38px]">
        <svg viewBox="0 0 32 28" className="h-7 w-8 sm:h-8 sm:w-9" fill="currentColor" aria-hidden="true">
          <path d="M16 1.2 29.4 8.4H2.6L16 1.2Z" />
          <path d="M4.2 9.6h23.6v1.7H4.2z" />
          <path d="M6.2 12.2h2.1V22H6.2zM11.3 12.2h2.1V22h-2.1zM16.4 12.2h2.1V22h-2.1zM21.5 12.2h2.1V22h-2.1zM26.2 12.2h2.1V22h-2.1z" />
          <path d="M3.4 22.6h25.2V25H3.4z" />
          <path d="M1.8 25.4h28.4V27.4H1.8z" />
        </svg>
      </div>
    </div>
  );
}

export default function HeroSection({
  backgroundImage,
  backgroundAlt,
  titlePrefix,
  titleMain,
  titleHighlight,
  titleSuffix,
  services,
  description,
  cta,
}: HeroSectionProps) {
  return (
    <section className="relative flex min-h-[620px] w-full items-center justify-center overflow-hidden pb-[168px] pt-12 sm:min-h-[680px] sm:pb-[188px] lg:min-h-[720px] lg:pt-14">
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-[center_42%]"
      />

      <div className="absolute inset-0 bg-[#06281c]/50 md:hidden" />

      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(58deg, transparent 40%, rgba(16, 74, 48, 0.50) 40%, rgba(16, 74, 48, 0.50) 44%, rgba(3, 28, 18, 0.78) 44%, rgba(3, 28, 18, 0.78) 56%, rgba(10, 56, 36, 0.52) 56%, rgba(10, 56, 36, 0.52) 60%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center text-white sm:px-6">
        <GlobeDome />

        <h1 className="mt-2 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] sm:text-[42px] lg:text-[50px]">
          {titlePrefix}
          <br />
          {titleMain}{" "}
          <span className="text-[#f0c85a]">{titleHighlight}</span>
          {titleSuffix}
        </h1>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] font-semibold text-white sm:text-[15px]">
          {services.map((service, idx) => (
            <span key={service} className="flex items-center gap-3">
              <span>{service}</span>
              {idx < services.length - 1 && (
                <span className="font-normal text-white/55">|</span>
              )}
            </span>
          ))}
        </div>

        <p className="mt-3 max-w-[460px] text-[13px] leading-relaxed text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] sm:text-sm">
          {description}
        </p>

        <Link
          href={cta.href}
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-linear-to-b from-[#f6d56f] to-[#e0b03f] px-6 py-2.5 text-sm font-bold text-[#1b241c] shadow-[0_8px_18px_rgba(0,0,0,0.18)] transition hover:from-[#f8de86] hover:to-[#e8ba4c] sm:px-7 sm:py-3"
        >
          <span>{cta.label}</span>
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

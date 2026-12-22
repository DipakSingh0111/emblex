import { FaPassport } from "react-icons/fa6";
import { LuCalendarCheck } from "react-icons/lu";
import { RiVisaLine } from "react-icons/ri";

export interface ServiceCardItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface ServiceCardsProps {
  cards: ServiceCardItem[];
}

function ServiceCardIcon({ type }: { type: string }) {
  const iconClass =
    "w-12 h-12 text-[#1e352b] group-hover:text-[#ecc863] transition-colors duration-300";

  switch (type) {
    case "passport":
      return <FaPassport className={iconClass} />;
    case "calendar":
      return <LuCalendarCheck className={iconClass} />;
    case "visa":
      return <RiVisaLine className={iconClass} />;
    default:
      return null;
  }
}

function DottedMap() {
  return (
    <svg
      viewBox="0 0 220 140"
      className="pointer-events-none absolute right-2 top-8 h-[78%] w-[72%] opacity-0 group-hover:opacity-[0.18] transition-opacity duration-300"
      aria-hidden="true"
    >
      {Array.from({ length: 18 }).map((_, row) =>
        Array.from({ length: 28 }).map((__, col) => {
          const x = 8 + col * 7.4;
          const y = 8 + row * 7.2;
          const land =
            (col > 3 && col < 10 && row > 3 && row < 9) ||
            (col > 8 && col < 13 && row > 7 && row < 14) ||
            (col > 12 && col < 18 && row > 2 && row < 8) ||
            (col > 16 && col < 24 && row > 4 && row < 11) ||
            (col > 20 && col < 26 && row > 10 && row < 15) ||
            (col > 6 && col < 11 && row > 11 && row < 16);
          if (!land) return null;
          return <circle key={`${row}-${col}`} cx={x} cy={y} r="1.15" fill="#d7e7dc" />;
        }),
      )}
    </svg>
  );
}

export default function ServiceCards({ cards }: ServiceCardsProps) {
  return (
    <section className="relative z-20 -mt-16 px-4 pb-6 md:pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
        {cards.map((card) => (
          <article
            key={card.id}
            className="group relative flex min-h-[270px] flex-col overflow-hidden rounded-xl bg-white hover:bg-[#083624] text-[#1a2421] hover:text-white px-7 pb-6 pt-7 shadow-[0_16px_40px_rgba(16,24,20,0.12)] transition-all duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <DottedMap />

            <div className="relative z-10">
              <ServiceCardIcon type={card.icon} />

              <h3 className="mt-5 text-[22px] font-bold tracking-tight">
                {card.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#5b6470] group-hover:text-white/85 transition-colors duration-300">
                {card.description}
              </p>
            </div>

            <div className="relative z-10 mt-auto flex items-end justify-between pt-8">
              <span className="mb-2 h-[2px] w-[118px] bg-[#d4ad45] group-hover:bg-[#efc75c] transition-colors duration-300" />
              <span className="select-none text-[42px] font-bold leading-none card-number-outline">
                {card.id}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

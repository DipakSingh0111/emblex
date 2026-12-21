import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export interface NavLinkItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavbarProps {
  brandName: string;
  brandSubtitle: string;
  links: NavLinkItem[];
  cta: {
    label: string;
    href: string;
  };
}

export default function Navbar({ brandName, brandSubtitle, links, cta }: NavbarProps) {
  return (
    <header className="bg-white sticky top-9 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center shrink-0 -ml-5">
          <Image
            src="/images/logo.png"
            alt={`${brandName} — ${brandSubtitle}`}
            width={260}
            height={76}
            className="h-16 w-auto object-contain object-left"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors py-1 relative ${
                link.active
                  ? "text-[#142d22] font-semibold after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#c79e3d]"
                  : "text-[#374151] hover:text-[#183b2c]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href={cta.href}
          className="inline-flex items-center gap-2 bg-[#c7a550] hover:bg-[#b8943e] text-white text-sm font-semibold px-5 py-2.5 rounded-md shadow-xs transition-colors shrink-0"
        >
          <span>{cta.label}</span>
          <FiArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </header>
  );
}

import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaLocationDot,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa6";
import { FiChevronRight } from "react-icons/fi";

export interface FooterSocial {
  name: string;
  href: string;
  label: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterProps {
  brandName: string;
  brandSubtitle: string;
  description: string;
  socials: FooterSocial[];
  columns: FooterColumn[];
  contact: {
    title: string;
    address: string;
    phone: string;
    email: string;
  };
  copyright: string;
}

function FooterSocialIcon({ name }: { name: string }) {
  switch (name) {
    case "facebook":
      return <FaFacebookF className="w-3.5 h-3.5" />;
    case "instagram":
      return <FaInstagram className="w-3.5 h-3.5" />;
    case "linkedin":
      return <FaLinkedinIn className="w-3.5 h-3.5" />;
    case "youtube":
      return <FaYoutube className="w-3.5 h-3.5" />;
    default:
      return null;
  }
}

export default function Footer({
  brandName,
  brandSubtitle,
  description,
  socials,
  columns,
  contact,
  copyright,
}: FooterProps) {
  return (
    <footer className="bg-[#052e1d] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* Brand Column */}
          <div className="lg:col-span-3 lg:pr-6 lg:border-r lg:border-white/15 flex flex-col">
            <Link href="/" className="flex items-center w-fit">
              <Image
                src="/images/logo-w.png"
                alt={`${brandName} — ${brandSubtitle}`}
                width={260}
                height={76}
                className="h-16 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 text-xs sm:text-[13px] text-white/80 leading-relaxed max-w-xs">
              {description}
            </p>

            <div className="w-10 h-[2px] bg-[#d9b24c] my-4" />

            <div className="flex items-center gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.label}
                  className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center text-white/90 hover:border-[#d9b24c] hover:text-[#d9b24c] transition-colors"
                >
                  <FooterSocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:px-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-bold text-white tracking-wide">
                  {col.title}
                </h3>
                <div className="w-10 h-[2px] bg-[#d9b24c] mt-2 mb-4" />
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-2 text-xs sm:text-[13px] text-white/80 hover:text-[#f1cf6d] transition-colors"
                      >
                        <FiChevronRight className="w-3.5 h-3.5 text-white/60 shrink-0" />
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 lg:pl-6 lg:border-l lg:border-white/15">
            <h3 className="text-sm font-bold text-white tracking-wide">
              {contact.title}
            </h3>
            <div className="w-10 h-[2px] bg-[#d9b24c] mt-2 mb-4" />
            <ul className="space-y-3.5 text-xs sm:text-[13px] text-white/85">
              <li className="flex items-start gap-3">
                <FaLocationDot className="w-3.5 h-3.5 text-white mt-0.5 shrink-0" />
                <span>{contact.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 hover:text-[#f1cf6d] transition-colors"
                >
                  <FaPhone className="w-3.5 h-3.5 text-white shrink-0" />
                  <span>{contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 hover:text-[#f1cf6d] transition-colors"
                >
                  <FaEnvelope className="w-3.5 h-3.5 text-white shrink-0" />
                  <span>{contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-5 border-t border-white/25 text-xs text-white/75 flex flex-wrap items-center justify-between gap-2">
          <span>
            {copyright} Powered by{" "}
            <a
              href="https://lestow.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f1cf6d] hover:underline font-semibold"
            >
              Lestow
            </a>
            .
          </span>
        </div>
      </div>
    </footer>
  );
}

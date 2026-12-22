import React from "react";
import {
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";

export interface SocialLink {
  name: string;
  href: string;
  label: string;
}

export interface TopBarProps {
  tagline: string;
  email: string;
  phone: string;
  socials: SocialLink[];
}

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "facebook":
      return <FaFacebookF className="w-4 h-4" />;
    case "x":
      return <FaXTwitter className="w-4 h-4" />;
    case "linkedin":
      return <FaLinkedinIn className="w-4 h-4" />;
    case "instagram":
      return <FaInstagram className="w-4 h-4" />;
    case "youtube":
      return <FaYoutube className="w-4 h-4" />;
    default:
      return null;
  }
}

export default function TopBar({ tagline, email, phone, socials }: TopBarProps) {
  return (
    <div className="sticky top-0 z-50 bg-[#183b2c] text-white/90 text-xs sm:text-sm border-b border-[#c4a14a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 sm:gap-6 min-w-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <FiMapPin className="w-3.5 h-3.5 text-[#dfc06c] shrink-0" />
            <span className="truncate">{tagline}</span>
          </div>
          <span className="text-white/25 hidden sm:inline">|</span>
          <a href={`mailto:${email}`} className="hidden sm:flex items-center gap-1.5 hover:text-[#dfc06c] transition-colors shrink-0">
            <FiMail className="w-3.5 h-3.5 text-[#dfc06c] shrink-0" />
            <span>{email}</span>
          </a>
          <span className="text-white/25 hidden md:inline">|</span>
          <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hidden md:flex items-center gap-1.5 hover:text-[#dfc06c] transition-colors">
            <FiPhone className="w-3.5 h-3.5 text-[#dfc06c] shrink-0" />
            <span>{phone}</span>
          </a>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          <span className="text-white/25 hidden sm:inline mr-1">|</span>
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              aria-label={social.label}
              className="text-white/85 hover:text-[#dfc06c] transition-colors"
            >
              <SocialIcon name={social.name} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

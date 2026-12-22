"use client";

import { useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FiArrowRight, FiChevronDown, FiMenu, FiX } from "react-icons/fi";

import siteData from "../../lib/siteData";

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
  resourceLinks?: { label: string; href: string }[];
}

function NavbarInner({
  brandName,
  brandSubtitle,
  links,
  cta,
  resourceLinks = siteData.navbar.resourceLinks,
}: NavbarProps) {
  const [openResources, setOpenResources] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const pathname = usePathname();

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isResourcesActive = resourceLinks.some((item) =>
    isLinkActive(item.href)
  );

  return (
    <header className="bg-white sticky top-10 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center shrink-0 -ml-3 sm:-ml-5">
          <Image
            src="/images/logo.png"
            alt={`${brandName} — ${brandSubtitle}`}
            width={260}
            height={76}
            className="h-12 sm:h-16 w-auto object-contain object-left"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {links.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <div key={link.label} className="flex items-center gap-6">
                <Link
                  href={link.href}
                  className={`text-[15px] font-medium transition-colors py-1 relative ${
                    active
                      ? "text-[#142d22] font-semibold"
                      : "text-[#374151] hover:text-[#183b2c]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#c79e3d] rounded-full"
                    />
                  )}
                </Link>

                {link.label === "Services" && (
                  <div
                    className="relative"
                    onMouseEnter={() => setOpenResources(true)}
                    onMouseLeave={() => setOpenResources(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenResources((prev) => !prev)}
                      className={`inline-flex items-center gap-1 text-[15px] font-medium py-1 cursor-pointer transition-colors relative ${
                        isResourcesActive
                          ? "text-[#142d22] font-semibold"
                          : "text-[#374151] hover:text-[#183b2c]"
                      }`}
                    >
                      <span>Resources</span>
                      <FiChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          openResources ? "rotate-180" : ""
                        }`}
                      />
                      {isResourcesActive && (
                        <motion.span
                          layoutId="navbar-active-underline"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#c79e3d] rounded-full"
                        />
                      )}
                    </button>

                    {openResources && (
                      <div className="absolute left-0 top-full pt-2 w-56 z-50">
                        <div className="bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                          {resourceLinks.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpenResources(false)}
                              className="block px-4 py-2 text-sm text-[#374151] hover:bg-[#f4efe4] hover:text-[#083b26] font-medium transition-colors"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={cta.href}
            className="hidden sm:inline-flex items-center gap-2 bg-[#c7a550] hover:bg-[#b8943e] text-white text-sm font-semibold px-5 py-2.5 rounded-md shadow-xs transition-colors shrink-0"
          >
            <span>{cta.label}</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-md text-[#142d22] hover:bg-gray-100 cursor-pointer"
          >
            {mobileOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-2 shadow-md">
          {links.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <div key={link.label} className="space-y-1">
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2 rounded-md text-sm font-medium ${
                    active
                      ? "bg-[#f4efe4] text-[#083b26] font-semibold"
                      : "text-[#374151] hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>

                {link.label === "Services" && (
                  <div>
                    <button
                      type="button"
                      onClick={() => setMobileResourcesOpen((prev) => !prev)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium text-[#374151] hover:bg-gray-50 cursor-pointer"
                    >
                      <span>Resources</span>
                      <FiChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileResourcesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileResourcesOpen && (
                      <div className="pl-4 space-y-1 mt-1">
                        {resourceLinks.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-1.5 rounded-md text-xs font-medium text-[#4b5563] hover:bg-[#f4efe4] hover:text-[#083b26]"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          <Link
            href={cta.href}
            onClick={() => setMobileOpen(false)}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-[#c7a550] hover:bg-[#b8943e] text-white text-sm font-semibold px-5 py-2.5 rounded-md shadow-xs transition-colors"
          >
            <span>{cta.label}</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}

export default function Navbar(props: NavbarProps) {
  return (
    <Suspense fallback={<div className="h-20 bg-white sticky top-10 z-40 shadow-xs" />}>
      <NavbarInner {...props} />
    </Suspense>
  );
}

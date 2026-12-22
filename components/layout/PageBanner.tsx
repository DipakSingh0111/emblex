"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiChevronRight } from "react-icons/fi";
import { FadeInUp } from "../ui/MotionPrimitives";

export interface PageBannerProps {
  title: string;
  breadcrumb: string;
  backgroundImage?: string;
}

const resourceRoutes = [
  "/mission-and-vision",
  "/awards",
  "/why-choose-us",
  "/our-team",
  "/testimonials",
  "/gallery",
  "/faqs",
];

function PageBannerInner({
  title,
  breadcrumb,
  backgroundImage = "/images/hero-embassy.jpg",
}: PageBannerProps) {
  const pathname = usePathname();

  const parents: { label: string; href?: string }[] = [];

  if (resourceRoutes.some((r) => pathname === r || pathname.startsWith(`${r}/`))) {
    parents.push({ label: "Resources" });
  }

  if (pathname.startsWith("/our-team/")) {
    parents.push({ label: "Our Team", href: "/our-team" });
  } else if (pathname.startsWith("/services/")) {
    parents.push({ label: "Services", href: "/services" });
  } else if (pathname.startsWith("/destinations/")) {
    parents.push({ label: "Destinations", href: "/destinations" });
  } else if (pathname.startsWith("/blogs/")) {
    parents.push({ label: "Blogs", href: "/blogs" });
  }

  return (
    <section className="relative w-full h-[220px] sm:h-[260px] flex items-center justify-center overflow-hidden">
      <Image
        src={backgroundImage}
        alt={title}
        fill
        priority
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/45" />

      <FadeInUp className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight drop-shadow-sm">
          {title}
        </h1>

        <nav
          aria-label="Breadcrumb"
          className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm text-white/90 font-medium"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1 hover:text-[#f1cf6d] transition-colors"
          >
            <FiHome className="w-3.5 h-3.5 shrink-0" />
            <span>Home</span>
          </Link>

          {parents.map((p) => (
            <span key={p.label} className="inline-flex items-center gap-1.5">
              <FiChevronRight className="w-3.5 h-3.5 text-white/60 shrink-0" />
              {p.href ? (
                <Link
                  href={p.href}
                  className="hover:text-[#f1cf6d] transition-colors"
                >
                  {p.label}
                </Link>
              ) : (
                <span>{p.label}</span>
              )}
            </span>
          ))}

          <FiChevronRight className="w-3.5 h-3.5 text-white/60 shrink-0" />
          <span className="text-[#f1cf6d]">{breadcrumb}</span>
        </nav>
      </FadeInUp>
    </section>
  );
}

export default function PageBanner(props: PageBannerProps) {
  return (
    <Suspense fallback={<div className="w-full h-[220px] sm:h-[260px] bg-[#083b26]" />}>
      <PageBannerInner {...props} />
    </Suspense>
  );
}

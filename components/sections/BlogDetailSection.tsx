import Image from "next/image";
import Link from "next/link";
import {
  FaCircleCheck,
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaWhatsapp,
  FaGraduationCap,
} from "react-icons/fa6";
import { LuCalendar } from "react-icons/lu";
import { FiUser, FiFolder, FiArrowRight } from "react-icons/fi";
import type { BlogItem } from "./LatestBlogs";
import { FadeInUp } from "../ui/MotionPrimitives";

export interface BlogDetailProps {
  blog: BlogItem;
  recentBlogs: BlogItem[];
}

function toSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

export default function BlogDetailSection({
  blog,
  recentBlogs,
}: BlogDetailProps) {
  const benefits = [
    "High-quality and globally recognized guidance",
    "Transparent documentation and application support",
    "Safe, inclusive, and reliable consular assistance",
    "Pathways to study, work, and permanent residency",
  ];

  const tags = [
    "Business & Management",
    "Information Technology",
    "Engineering",
    "Healthcare",
    "Hospitality",
  ];

  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Article Content */}
        <article className="lg:col-span-8 space-y-6">
          <FadeInUp>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#083b26] leading-tight tracking-tight">
              {blog.title}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#6b7280]">
              <span className="inline-flex items-center gap-1.5">
                <LuCalendar className="w-3.5 h-3.5 text-[#dca124]" />
                <span>{blog.date}</span>
              </span>
              <span className="text-[#d1d5db]">|</span>
              <span className="inline-flex items-center gap-1.5">
                <FiUser className="w-3.5 h-3.5 text-[#dca124]" />
                <span>By Admin</span>
              </span>
              <span className="text-[#d1d5db]">|</span>
              <span className="inline-flex items-center gap-1.5">
                <FiFolder className="w-3.5 h-3.5 text-[#dca124]" />
                <span>{blog.category}</span>
              </span>
            </div>

            <div className="mt-5 relative h-[280px] sm:h-[360px] rounded-2xl overflow-hidden shadow-md">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover"
              />
            </div>

            <p className="mt-5 text-xs sm:text-sm text-[#4b5563] leading-relaxed">
              Navigating international visa and consular procedures requires
              accurate information, timely preparation, and expert support.
              Whether you are planning to travel, study, or work abroad,
              understanding every step ensures a smooth and stress-free
              application journey.
            </p>
          </FadeInUp>

          <FadeInUp>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#083b26] border-l-4 border-[#dca124] pl-3">
                  Why Proper Guidance Matters?
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                  Every destination has specific documentation, financial, and
                  eligibility criteria. With structured planning and verified
                  checklists, applicants can avoid common mistakes and delays.
                </p>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#083b26] border-l-4 border-[#dca124] pl-3">
                  Top Benefits for International Applicants
                </h3>
                <div className="mt-3 bg-[#fdfbf7] rounded-xl p-5 border border-[#f1ece1]">
                  <ul className="space-y-2.5">
                    {benefits.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-[#374151]"
                      >
                        <FaCircleCheck className="w-4 h-4 text-[#dca124] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#083b26] border-l-4 border-[#dca124] pl-3">
                  Popular Categories &amp; Pathways
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-[#4b5563]">
                  Explore programs and visa categories across high-demand fields:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#fdf6e4] text-[#083b26] text-xs font-semibold px-3.5 py-1.5 rounded-full border border-[#f3e5be]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#083b26] border-l-4 border-[#dca124] pl-3">
                  Final Thoughts
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                  Taking the right step with trusted visa and consular experts
                  opens the door to global opportunities. Reach out to our team
                  for personalized assistance tailored to your destination.
                </p>
              </div>

              {/* Share Row */}
              <div className="pt-4 border-t border-[#eee9df] flex items-center gap-3">
                <span className="text-xs font-bold text-[#083b26]">Share:</span>
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                  className="w-8 h-8 rounded-full border border-[#d1d5db] flex items-center justify-center text-[#083b26] hover:bg-[#083b26] hover:text-white transition-colors"
                >
                  <FaFacebookF className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                  className="w-8 h-8 rounded-full border border-[#d1d5db] flex items-center justify-center text-[#083b26] hover:bg-[#083b26] hover:text-white transition-colors"
                >
                  <FaXTwitter className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="w-8 h-8 rounded-full border border-[#d1d5db] flex items-center justify-center text-[#083b26] hover:bg-[#083b26] hover:text-white transition-colors"
                >
                  <FaLinkedinIn className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on WhatsApp"
                  className="w-8 h-8 rounded-full border border-[#d1d5db] flex items-center justify-center text-[#083b26] hover:bg-[#083b26] hover:text-white transition-colors"
                >
                  <FaWhatsapp className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </FadeInUp>
        </article>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <FadeInUp>
            <div className="bg-[#f8f9f8] rounded-xl p-5 border border-[#ece8df]">
              <h3 className="text-lg font-extrabold text-[#083b26]">
                Recent Blogs
              </h3>
              <div className="w-12 h-[2px] bg-[#dca124] mt-2 mb-4" />

              <div className="space-y-4">
                {recentBlogs.map((item) => (
                  <Link
                    key={item.id}
                    href={`/blogs/${toSlug(item.title)}`}
                    className="group flex items-start gap-3"
                  >
                    <div className="relative w-20 h-14 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-[#083b26] group-hover:text-[#dca124] transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h4>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#6b7280]">
                        <LuCalendar className="w-3 h-3 text-[#dca124]" />
                        <span>{item.date}</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </FadeInUp>

          {/* Study Abroad Promo Card */}
          <FadeInUp>
            <div className="bg-[#083b26] text-white rounded-2xl p-6 shadow-md">
              <FaGraduationCap className="w-9 h-9 text-[#ecc863] mb-3" />
              <h4 className="text-xl font-extrabold leading-snug">
                Want to Study Abroad?
              </h4>
              <p className="mt-2 text-xs text-white/80 leading-relaxed">
                Get expert guidance and a personalized study plan from our
                counselors.
              </p>
              <Link
                href="/enquire"
                className="mt-5 inline-flex items-center gap-2 bg-linear-to-b from-[#f5d778] to-[#dfae3f] text-[#14221b] text-xs font-bold px-5 py-2.5 rounded-lg shadow-sm"
              >
                <span>Enquire Now</span>
                <FiArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </FadeInUp>
        </aside>
      </div>
    </main>
  );
}

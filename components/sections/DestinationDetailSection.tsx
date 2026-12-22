import Image from "next/image";
import Link from "next/link";
import {
  FaGraduationCap,
  FaBriefcase,
  FaAward,
  FaCircleCheck,
} from "react-icons/fa6";
import { LuUsers } from "react-icons/lu";
import { FiChevronRight, FiArrowRight } from "react-icons/fi";
import { FadeInUp } from "../ui/MotionPrimitives";

export interface DestinationDetailProps {
  country: string;
  allCountries: { id: string; country: string }[];
  image?: string;
}

function toSlug(name: string) {
  return name.toLowerCase().trim().replace(/\s+/g, "-");
}

export default function DestinationDetailSection({
  country,
  allCountries,
  image = "/images/hero-embassy.jpg",
}: DestinationDetailProps) {
  const highlights = [
    { label: "World-Class Education", icon: "cap" },
    { label: "Multicultural Environment", icon: "users" },
    { label: "Work Opportunities", icon: "briefcase" },
    { label: "Pathway to Permanent Residency", icon: "award" },
  ];

  const demandJobs = [
    "Information Technology (IT)",
    "Healthcare & Nursing",
    "Engineering",
    "Finance & Accounting",
    "Education & Teaching",
  ];

  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <FadeInUp>
            <div className="bg-[#f8f9f8] rounded-xl p-5 border border-[#ece8df]">
              <h3 className="text-lg font-extrabold text-[#083b26] mb-4">
                Our Destinations
              </h3>
              <ul className="space-y-2.5">
                {allCountries.map((item) => {
                  const isActive = item.country === country;
                  return (
                    <li key={item.id}>
                      <Link
                        href={`/destinations/${toSlug(item.country)}`}
                        className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-bold transition-colors ${
                          isActive
                            ? "bg-[#083b26] text-white"
                            : "bg-white text-[#083b26] hover:bg-[#eef3ef] border border-[#ece8df]"
                        }`}
                      >
                        <span>{item.country}</span>
                        <FiChevronRight className="w-4 h-4 shrink-0" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </FadeInUp>

          {/* Promo Card */}
          <FadeInUp>
            <div className="relative rounded-2xl overflow-hidden h-[260px] flex flex-col justify-end p-6 text-white shadow-md">
              <Image
                src={image}
                alt="Explore Global Destinations"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#052e1d]/95 via-[#052e1d]/65 to-transparent" />
              <div className="relative z-10">
                <span className="text-xs text-white/80 font-medium">
                  Explore Global
                </span>
                <h4 className="text-xl font-extrabold leading-snug mt-0.5 mb-4">
                  Study &amp; Work
                  <br />
                  Destinations
                </h4>
                <Link
                  href="/enquire"
                  className="inline-flex items-center gap-2 bg-linear-to-b from-[#f5d778] to-[#dfae3f] text-[#14221b] text-xs font-bold px-5 py-2.5 rounded-full shadow-sm"
                >
                  <span>Enquire Now</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </FadeInUp>
        </aside>

        {/* Right Main Content */}
        <div className="lg:col-span-8 space-y-8">
          <FadeInUp>
            <div className="relative h-[280px] sm:h-[340px] rounded-2xl overflow-hidden shadow-md">
              <Image
                src={image}
                alt={`Study in ${country}`}
                fill
                className="object-cover"
              />
            </div>

            <h2 className="mt-6 text-3xl sm:text-4xl font-extrabold text-[#083b26] tracking-tight">
              Study in{" "}
              <span className="text-[#dca124] italic">{country}</span>
            </h2>
            <div className="w-14 h-[2px] bg-[#dca124] my-3" />

            <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
              {country} is one of the world&apos;s most popular destinations for
              international students and professionals, known for its
              prestigious institutions, high-quality education, and excellent
              career opportunities.
            </p>

            {/* 4 Mini Feature Cards */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#f8f9f8] rounded-xl p-4 border border-[#ece8df] text-center flex flex-col items-center justify-center"
                >
                  <div className="text-[#dca124] mb-2">
                    {item.icon === "cap" && (
                      <FaGraduationCap className="w-8 h-8" />
                    )}
                    {item.icon === "users" && <LuUsers className="w-8 h-8" />}
                    {item.icon === "briefcase" && (
                      <FaBriefcase className="w-8 h-8" />
                    )}
                    {item.icon === "award" && <FaAward className="w-8 h-8" />}
                  </div>
                  <span className="text-[11px] font-bold text-[#083b26] leading-snug">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </FadeInUp>

          {/* Demand Jobs & Business Planning */}
          <FadeInUp>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#eee9df]">
              <div>
                <h3 className="text-lg font-extrabold text-[#083b26]">
                  Most Demand Jobs in {country}
                </h3>
                <div className="w-12 h-[2px] bg-[#dca124] mt-2 mb-4" />
                <ul className="space-y-2.5">
                  {demandJobs.map((job) => (
                    <li
                      key={job}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[#374151]"
                    >
                      <FaCircleCheck className="w-4 h-4 text-[#dca124] shrink-0" />
                      <span>{job}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[#083b26]">
                  Business Planning
                </h3>
                <div className="w-12 h-[2px] bg-[#dca124] mt-2 mb-4" />
                <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                  We help applicants plan their international study, work, and
                  business pathways with clear documentation, financial
                  guidance, and end-to-end consular support.
                </p>
              </div>
            </div>
          </FadeInUp>

          {/* Sales & Marketing Strategy + Numbered Blocks */}
          <FadeInUp>
            <div className="pt-4 border-t border-[#eee9df]">
              <h3 className="text-lg font-extrabold text-[#083b26]">
                Application &amp; Visa Strategy
              </h3>
              <div className="w-12 h-[2px] bg-[#dca124] mt-2 mb-3" />
              <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                Our structured approach ensures every document, form, and
                timeline is verified before submission to maximize your chances
                of a smooth approval.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <span className="text-3xl font-extrabold text-[#e5e7eb] leading-none select-none">
                    01
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-[#083b26] mb-1">
                      Quality Visa Service
                    </h4>
                    <p className="text-xs text-[#4b5563] leading-relaxed">
                      Dedicated guidance tailored to {country}&apos;s latest
                      immigration and visa requirements.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-3xl font-extrabold text-[#e5e7eb] leading-none select-none">
                    02
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-[#083b26] mb-1">
                      Global Connection
                    </h4>
                    <p className="text-xs text-[#4b5563] leading-relaxed">
                      Trusted support connecting students and professionals with
                      global opportunities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>
    </main>
  );
}

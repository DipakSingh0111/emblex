import Image from "next/image";
import { FaAward, FaPlane, FaBriefcase, FaGraduationCap } from "react-icons/fa6";
import { LuUsers, LuFileText } from "react-icons/lu";
import { FiGlobe } from "react-icons/fi";
import { FadeInUp } from "../ui/MotionPrimitives";

export interface TeamDetailProps {
  name: string;
  role: string;
  image: string;
}

export default function TeamDetailSection({
  name,
  role,
  image,
}: TeamDetailProps) {
  const experience = [
    { period: "2018 – Present", title: `${role} – VisaServices` },
    {
      period: "2014 – 2018",
      title: "Immigration Consultant – Global Visa Solutions",
    },
    { period: "2010 – 2014", title: "Visa Advisor – TravelBridge Consultants" },
  ];

  const expertise = [
    { label: "Global Visa Consultation", icon: "plane" },
    { label: "Immigration Planning", icon: "file" },
    { label: "Study & Work Visas", icon: "users" },
    { label: "Business Immigration", icon: "briefcase" },
  ];

  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Profile Row */}
        <FadeInUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4 relative">
              <div
                className="pointer-events-none absolute -top-3 -left-3 w-28 h-28 rounded-2xl bg-[#dca124]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-[#dca124]"
                aria-hidden="true"
              />
              <div className="relative z-10 h-[340px] rounded-2xl overflow-hidden shadow-md bg-[#f8f9f8]">
                <Image
                  src={image}
                  alt={name}
                  fill
                  unoptimized
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#083b26] tracking-tight">
                {name}
              </h2>
              <p className="text-sm font-semibold text-[#4b5563] mt-1">{role}</p>
              <div className="w-12 h-[2px] bg-[#dca124] my-4" />

              <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed max-w-2xl">
                {name} is the {role} of VisaServices, with over 12 years of
                experience in the visa and immigration industry. He is
                passionate about helping individuals and businesses achieve
                their global goals through reliable, transparent, and
                client-focused services.
              </p>

              {/* 3 Stats Box */}
              <div className="mt-6 bg-[#f8f9f8] rounded-xl border border-[#ece8df] p-5 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#e5e7eb] text-center">
                <div className="py-2 sm:py-0 sm:px-4 flex flex-col items-center">
                  <FaAward className="w-6 h-6 text-[#dca124] mb-1.5" />
                  <span className="text-xl font-extrabold text-[#083b26]">
                    12+
                  </span>
                  <span className="text-xs text-[#6b7280]">
                    Years of Experience
                  </span>
                </div>
                <div className="py-2 sm:py-0 sm:px-4 flex flex-col items-center">
                  <LuUsers className="w-6 h-6 text-[#dca124] mb-1.5" />
                  <span className="text-xl font-extrabold text-[#083b26]">
                    5,000+
                  </span>
                  <span className="text-xs text-[#6b7280]">Clients Guided</span>
                </div>
                <div className="py-2 sm:py-0 sm:px-4 flex flex-col items-center">
                  <FiGlobe className="w-6 h-6 text-[#dca124] mb-1.5" />
                  <span className="text-xl font-extrabold text-[#083b26]">
                    30+
                  </span>
                  <span className="text-xs text-[#6b7280]">Destinations</span>
                </div>
              </div>
            </div>
          </div>
        </FadeInUp>

        {/* Bottom Experience & Expertise */}
        <FadeInUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Professional Experience */}
            <div className="lg:col-span-6">
              <h3 className="text-xl font-extrabold text-[#083b26]">
                Professional Experience
              </h3>
              <div className="w-12 h-[2px] bg-[#dca124] mt-2 mb-6" />

              <div className="relative pl-6 space-y-6 border-l-2 border-[#083b26]/25 ml-2">
                {experience.map((exp) => (
                  <div key={exp.period} className="relative">
                    <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#dca124]" />
                    <h4 className="text-sm font-bold text-[#083b26]">
                      {exp.period}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#4b5563] mt-0.5">
                      {exp.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Expertise & Education */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <h3 className="text-xl font-extrabold text-[#083b26]">
                  Core Expertise
                </h3>
                <div className="w-12 h-[2px] bg-[#dca124] mt-2 mb-5" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {expertise.map((item) => (
                    <div
                      key={item.label}
                      className="bg-[#f8f9f8] rounded-xl p-3.5 border border-[#ece8df] flex items-center gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#fdf6e4] flex items-center justify-center shrink-0 text-[#dca124]">
                        {item.icon === "plane" && <FaPlane className="w-4 h-4" />}
                        {item.icon === "file" && <LuFileText className="w-4 h-4" />}
                        {item.icon === "users" && <LuUsers className="w-4 h-4" />}
                        {item.icon === "briefcase" && (
                          <FaBriefcase className="w-4 h-4" />
                        )}
                      </div>
                      <span className="text-xs font-bold text-[#083b26]">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-[#083b26]">
                  Education
                </h3>
                <div className="w-12 h-[2px] bg-[#dca124] mt-2 mb-4" />

                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-lg bg-[#fdf6e4] flex items-center justify-center shrink-0 text-[#dca124]">
                    <FaGraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#083b26]">
                      MBA in International Business
                    </h4>
                    <p className="text-xs text-[#6b7280]">
                      University of Delhi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </main>
  );
}

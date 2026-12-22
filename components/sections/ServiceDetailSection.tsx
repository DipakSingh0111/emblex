import Image from "next/image";
import {
  FaGraduationCap,
  FaPlane,
  FaCircleCheck,
  FaPassport,
} from "react-icons/fa6";
import {
  LuClipboardCheck,
  LuUsers,
  LuHeadphones,
  LuFileText,
} from "react-icons/lu";
import { FiEdit, FiArrowRight } from "react-icons/fi";
import { FadeInUp } from "../ui/MotionPrimitives";

export interface ServiceDetailProps {
  title: string;
  description: string;
  image?: string;
}

export default function ServiceDetailSection({
  title,
  description,
  image = "/images/hero-embassy.jpg",
}: ServiceDetailProps) {
  const words = title.split(" ");
  const titlePrefix = words.slice(0, -1).join(" ") || title;
  const titleHighlight = words.length > 1 ? words[words.length - 1] : "";

  const highlights = [
    { label: "University Selection Support", icon: "cap" },
    { label: "Application Assistance", icon: "clip" },
    { label: "Visa Documentation", icon: "users" },
    { label: "Pre-Departure Guidance", icon: "plane" },
  ];

  const benefits = [
    "Access to world-class education and global opportunities",
    "Global exposure and international career pathways",
    "Pathway to work and permanent residency (in eligible countries)",
  ];

  const processSteps = [
    {
      title: "Consultation",
      desc: "Understand your goals and eligibility",
      icon: "headset",
    },
    {
      title: "Documentation",
      desc: "Prepare and review required documents",
      icon: "file",
    },
    {
      title: "Application",
      desc: "Complete and submit your visa application",
      icon: "edit",
    },
    {
      title: "Visa Approval",
      desc: "Get your visa with our expert support",
      icon: "passport",
    },
  ];

  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Overview */}
        <FadeInUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 relative">
              <div
                className="pointer-events-none absolute -top-3 -left-3 w-28 h-28 rounded-2xl bg-[#dca124]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-[#dca124]"
                aria-hidden="true"
              />
              <div className="relative z-10 h-[340px] rounded-2xl overflow-hidden shadow-md bg-[#f3f4f6]">
                <Image src={image} alt={title} fill className="object-cover" />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="w-14 h-14 rounded-xl bg-[#fdf6e4] flex items-center justify-center mb-3 text-[#dca124]">
                <FaGraduationCap className="w-8 h-8" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#083b26] tracking-tight">
                {titlePrefix}{" "}
                {titleHighlight && (
                  <span className="text-[#dca124] italic">
                    {titleHighlight}
                  </span>
                )}
              </h2>
              <div className="w-14 h-[2px] bg-[#dca124] my-3" />

              <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed max-w-2xl">
                {description} We guide you through the entire process, from
                selecting the right option to a successful visa approval.
              </p>

              {/* 4 Mini Feature Cards */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#f8f9f8] rounded-xl p-3.5 border border-[#ece8df] text-center flex flex-col items-center justify-center"
                  >
                    <div className="text-[#dca124] mb-2">
                      {item.icon === "cap" && (
                        <FaGraduationCap className="w-7 h-7" />
                      )}
                      {item.icon === "clip" && (
                        <LuClipboardCheck className="w-7 h-7" />
                      )}
                      {item.icon === "users" && <LuUsers className="w-7 h-7" />}
                      {item.icon === "plane" && <FaPlane className="w-7 h-7" />}
                    </div>
                    <span className="text-[11px] font-bold text-[#083b26] leading-snug">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeInUp>

        {/* What is & Key Benefits */}
        <FadeInUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-4 border-t border-[#eee9df]">
            <div className="lg:col-span-6">
              <h3 className="text-xl font-extrabold text-[#083b26]">
                What is a {title}?
              </h3>
              <div className="w-12 h-[2px] bg-[#dca124] mt-2 mb-4" />
              <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                A {title.toLowerCase()} allows you to travel, study, or work in
                a foreign country with proper legal authorization. It gives you
                the opportunity to gain international exposure, achieve your
                goals, and build better prospects.
              </p>
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-xl font-extrabold text-[#083b26]">
                Key Benefits
              </h3>
              <div className="w-12 h-[2px] bg-[#dca124] mt-2 mb-4" />
              <ul className="space-y-3">
                {benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#374151]"
                  >
                    <FaCircleCheck className="w-5 h-5 text-[#dca124] mt-0.5 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeInUp>

        {/* Our Process */}
        <FadeInUp>
          <div>
            <h3 className="text-xl font-extrabold text-[#083b26]">
              Our Process
            </h3>
            <div className="w-12 h-[2px] bg-[#dca124] mt-2 mb-6" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {processSteps.map((step, idx) => (
                <div key={step.title} className="relative flex items-stretch h-full">
                  <div className="w-full h-full bg-[#f8f9f8] rounded-xl p-6 border border-[#ece8df] text-center flex flex-col items-center justify-center">
                    <div className="w-14 h-14 rounded-lg bg-[#fdf6e4] flex items-center justify-center mb-3 text-[#dca124]">
                      {step.icon === "headset" && (
                        <LuHeadphones className="w-7 h-7" />
                      )}
                      {step.icon === "file" && <LuFileText className="w-7 h-7" />}
                      {step.icon === "edit" && <FiEdit className="w-7 h-7" />}
                      {step.icon === "passport" && (
                        <FaPassport className="w-7 h-7" />
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-[#083b26] mb-1">
                      {step.title}
                    </h4>
                    <p className="text-xs text-[#4b5563] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {idx < processSteps.length - 1 && (
                    <FiArrowRight className="hidden lg:block self-center w-5 h-5 text-[#dca124] -mr-3 ml-1 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </FadeInUp>
      </div>
    </main>
  );
}

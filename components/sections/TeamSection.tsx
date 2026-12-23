import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa6";
import { FadeInUp } from "../ui/MotionPrimitives";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface TeamSectionProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  members: TeamMember[];
}

export default function TeamSection({
  titlePrefix,
  titleHighlight,
  description,
  members,
}: TeamSectionProps) {
  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <FadeInUp>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#083b26] tracking-tight">
              {titlePrefix}{" "}
              <span className="text-[#dca124]">{titleHighlight}</span>
            </h2>
            <div className="w-16 h-[2px] bg-[#dca124] mx-auto my-3" />
            <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
              {description}
            </p>
          </div>
        </FadeInUp>

        <FadeInUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {members.map((member) => (
              <div
                key={member.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#ece8df] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_28px_rgba(8,59,38,0.08)] transition-all text-center flex flex-col"
              >
                <div className="relative w-full h-64 overflow-hidden bg-[#f8f9f8]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    unoptimized
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col items-center">
                  <Link
                    href={`/our-team/${member.name.toLowerCase().trim().replace(/\s+/g, "-")}`}
                    className="block"
                  >
                    <h3 className="text-base font-bold text-[#083b26] hover:text-[#dca124] transition-colors">
                      {member.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-[#6b7280] mt-0.5">{member.role}</p>
                  <div className="w-8 h-[1.5px] bg-[#dca124] my-3" />
                  <div className="flex items-center gap-2.5">
                    <a
                      href="https://www.linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} LinkedIn`}
                      className="w-7 h-7 rounded-full border border-[#d1d5db] flex items-center justify-center text-[#083b26] hover:bg-[#083b26] hover:text-white hover:border-[#083b26] transition-colors"
                    >
                      <FaLinkedinIn className="w-3 h-3" />
                    </a>
                    <a
                      href="https://www.instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} Instagram`}
                      className="w-7 h-7 rounded-full border border-[#d1d5db] flex items-center justify-center text-[#083b26] hover:bg-[#083b26] hover:text-white hover:border-[#083b26] transition-colors"
                    >
                      <FaInstagram className="w-3 h-3" />
                    </a>
                    <a
                      href="https://www.facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} Facebook`}
                      className="w-7 h-7 rounded-full border border-[#d1d5db] flex items-center justify-center text-[#083b26] hover:bg-[#083b26] hover:text-white hover:border-[#083b26] transition-colors"
                    >
                      <FaFacebookF className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeInUp>
      </div>
    </main>
  );
}

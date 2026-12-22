"use client";

import Image from "next/image";
import {
  FiMail,
  FiUser,
  FiPhone,
  FiMessageSquare,
  FiArrowRight,
  FiMapPin,
} from "react-icons/fi";
import { FadeInUp } from "./MotionPrimitives";

export interface ContactSectionProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  image: string;
  services: string[];
  office: { title: string; address: string };
  phone: { title: string; lines: string[] };
  email: { title: string; lines: string[] };
  mapTitle: string;
}

export default function ContactSection({
  titlePrefix,
  titleHighlight,
  description,
  image,
  services,
  office,
  phone,
  email,
  mapTitle,
}: ContactSectionProps) {
  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Top Form + Image */}
        <FadeInUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="w-11 h-11 rounded-lg bg-[#fdf6e4] flex items-center justify-center mb-4">
                <FiMail className="w-5 h-5 text-[#dca124]" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#083b26] leading-tight tracking-tight">
                {titlePrefix}{" "}
                <span className="text-[#dca124]">{titleHighlight}</span>
              </h2>

              <p className="mt-3 text-xs sm:text-sm text-[#4b5563] leading-relaxed max-w-lg">
                {description}
              </p>

              <form className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <FiUser className="w-4 h-4 text-[#9ca3af] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Your Name*"
                      required
                      className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] focus:outline-none focus:border-[#083b26]"
                    />
                  </div>
                  <div className="relative">
                    <FiMail className="w-4 h-4 text-[#9ca3af] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="Email Address*"
                      required
                      className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] focus:outline-none focus:border-[#083b26]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <FiPhone className="w-4 h-4 text-[#9ca3af] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="Phone Number*"
                      required
                      className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] focus:outline-none focus:border-[#083b26]"
                    />
                  </div>
                  <select
                    defaultValue=""
                    className="w-full px-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] text-[#374151] focus:outline-none focus:border-[#083b26]"
                  >
                    <option value="" disabled>
                      Select Service
                    </option>
                    {services.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <FiMessageSquare className="w-4 h-4 text-[#9ca3af] absolute left-3.5 top-3.5" />
                  <textarea
                    rows={4}
                    placeholder="Your Message*"
                    required
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] focus:outline-none focus:border-[#083b26]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-linear-to-b from-[#f5d778] to-[#dfae3f] hover:from-[#f8df8d] hover:to-[#e6b94c] text-[#14221b] font-bold text-sm px-7 py-3 rounded-md shadow-sm transition-all cursor-pointer"
                >
                  <span>Send Message</span>
                  <FiArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border-b-4 border-r-4 border-[#d9a633] shadow-md">
                <Image
                  src={image}
                  alt="Contact EMBLEX"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </FadeInUp>

        {/* 3 Contact Info Cards */}
        <FadeInUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#fdfbf7] rounded-xl p-6 border border-[#f1ece1] flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-[#fdf6e4] flex items-center justify-center shrink-0">
                <FiMapPin className="w-5 h-5 text-[#dca124]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#083b26] mb-1">
                  {office.title}
                </h3>
                <p className="text-xs text-[#4b5563] leading-relaxed">
                  {office.address}
                </p>
              </div>
            </div>

            <div className="bg-[#fdfbf7] rounded-xl p-6 border border-[#f1ece1] flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-[#fdf6e4] flex items-center justify-center shrink-0">
                <FiPhone className="w-5 h-5 text-[#dca124]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#083b26] mb-1">
                  {phone.title}
                </h3>
                {phone.lines.map((line) => (
                  <p key={line} className="text-xs text-[#4b5563]">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <div className="bg-[#fdfbf7] rounded-xl p-6 border border-[#f1ece1] flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-[#fdf6e4] flex items-center justify-center shrink-0">
                <FiMail className="w-5 h-5 text-[#dca124]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#083b26] mb-1">
                  {email.title}
                </h3>
                {email.lines.map((line) => (
                  <p key={line} className="text-xs text-[#4b5563]">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </FadeInUp>

        {/* Map Card with Embedded Google Map */}
        <FadeInUp>
          <div className="relative rounded-2xl overflow-hidden border border-[#ece8df] bg-[#eef2ef] h-[300px] flex items-center justify-start p-6">
            <iframe
              title="EMBLEX Office Location"
              src="https://www.google.com/maps?q=New%20Delhi%2C%20India&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="relative bg-white rounded-xl p-5 shadow-lg max-w-xs z-10">
              <h3 className="text-base font-bold text-[#083b26] mb-2">
                Visit Our Office
              </h3>
              <p className="text-xs font-semibold text-[#14221b] mb-1">
                {mapTitle}
              </p>
              <p className="text-xs text-[#4b5563] mb-4">{office.address}</p>
              <a
                href="https://maps.google.com/?q=New+Delhi+India"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#083b26] hover:bg-[#0b4d32] text-white text-xs font-semibold px-4 py-2 rounded-md transition-colors"
              >
                <FiMapPin className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </FadeInUp>
      </div>
    </main>
  );
}

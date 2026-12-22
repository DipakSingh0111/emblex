"use client";

import { useState } from "react";
import Image from "next/image";
import { FiPlus, FiMinus } from "react-icons/fi";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqSectionProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2Highlight: string;
  description: string;
  image: string;
  items: FaqItem[];
}

export default function FaqSection({
  eyebrow,
  titleLine1,
  titleLine2Highlight,
  description,
  image,
  items,
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? "");

  return (
    <section id="faqs" className="pt-6 pb-4 md:pt-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="text-xs font-bold tracking-[0.14em] text-[#083b26] uppercase">
              {eyebrow}
            </span>
            <span className="flex items-center">
              <span className="w-12 h-[1.5px] bg-[#d9a633]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#d9a633]" />
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#083b26] leading-tight tracking-tight">
            {titleLine1}
            <br />
            <span className="text-[#dca124] italic">{titleLine2Highlight}</span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm text-[#4b5563] leading-relaxed max-w-md">
            {description}
          </p>

          <div className="mt-4 relative w-full max-w-[420px] h-[260px]">
            <Image
              src={image}
              alt="Passport and travel illustration"
              fill
              className="object-contain object-left"
            />
          </div>
        </div>

        {/* Right Accordion */}
        <div className="lg:col-span-7 space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-lg overflow-hidden border border-[#eee9df] bg-[#fdfbf7]"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  className={`w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base transition-colors cursor-pointer ${
                    isOpen
                      ? "bg-[#063b25] text-white"
                      : "bg-[#fdfbf7] text-[#083b26] hover:bg-[#f6f2e9]"
                  }`}
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <FiMinus className="w-4 h-4 shrink-0" />
                  ) : (
                    <FiPlus className="w-4 h-4 shrink-0" />
                  )}
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out bg-[#fdfbf7] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 py-4 text-xs sm:text-sm text-[#374151] leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import {
  FiUser,
  FiPhone,
  FiMail,
  FiCalendar,
  FiArrowRight,
  FiEdit,
  FiMessageSquare,
} from "react-icons/fi";
import {
  LuHeadphones,
  LuFileText,
  LuCircleCheck,
  LuGraduationCap,
  LuPlane,
} from "react-icons/lu";
import { FadeInUp } from "../ui/MotionPrimitives";

export default function EnquirySection() {
  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto space-y-10">
        <FadeInUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-[0.14em] text-[#083b26] uppercase">
                ENQUIRE NOW
              </span>

              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#083b26] leading-tight tracking-tight">
                Take the First Step
                <br />
                Towards Your{" "}
                <span className="text-[#dca124] italic">Global Journey</span>
              </h2>

              <p className="mt-4 text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                Share your details with us and our experts will get in touch to
                guide you with the right visa, course, and destination options.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#fdf6e4] flex items-center justify-center shrink-0">
                    <LuHeadphones className="w-5 h-5 text-[#dca124]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#083b26]">
                      Expert Guidance
                    </h3>
                    <p className="text-xs text-[#4b5563] mt-0.5">
                      Get personalized advice from visa experts.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#fdf6e4] flex items-center justify-center shrink-0">
                    <LuFileText className="w-5 h-5 text-[#dca124]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#083b26]">
                      Right Study Options
                    </h3>
                    <p className="text-xs text-[#4b5563] mt-0.5">
                      Find the best courses and universities for you.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#fdf6e4] flex items-center justify-center shrink-0">
                    <LuCircleCheck className="w-5 h-5 text-[#dca124]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#083b26]">
                      End-to-End Support
                    </h3>
                    <p className="text-xs text-[#4b5563] mt-0.5">
                      From application to visa approval.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7 relative">
              <div
                className="pointer-events-none absolute -top-4 -left-4 w-28 h-28 rounded-2xl bg-[#dca124]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -top-4 -right-4 w-32 h-32 rounded-2xl bg-[#083b26]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-[#dca124]"
                aria-hidden="true"
              />

              <div className="relative z-10 bg-white rounded-2xl p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-[#f1ece1]">
                <FiEdit className="w-7 h-7 text-[#dca124] mb-3" />
                <h3 className="text-2xl font-extrabold text-[#083b26]">
                  Enquiry Form
                </h3>
                <div className="w-14 h-[2px] bg-[#dca124] mt-2 mb-6" />

                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <FiUser className="w-4 h-4 text-[#dca124] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Your Name*"
                        required
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] focus:outline-none focus:border-[#083b26]"
                      />
                    </div>
                    <div className="relative">
                      <FiPhone className="w-4 h-4 text-[#dca124] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        placeholder="Phone Number*"
                        required
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] focus:outline-none focus:border-[#083b26]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <FiMail className="w-4 h-4 text-[#dca124] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        placeholder="Email Address*"
                        required
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] focus:outline-none focus:border-[#083b26]"
                      />
                    </div>
                    <div className="relative">
                      <FiCalendar className="w-4 h-4 text-[#dca124] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select
                        defaultValue=""
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] text-[#374151] focus:outline-none focus:border-[#083b26]"
                      >
                        <option value="" disabled>
                          Preferred Intake
                        </option>
                        <option value="jan">January 2027</option>
                        <option value="may">May 2027</option>
                        <option value="sep">September 2027</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <LuGraduationCap className="w-4 h-4 text-[#dca124] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select
                        defaultValue=""
                        required
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] text-[#374151] focus:outline-none focus:border-[#083b26]"
                      >
                        <option value="" disabled>
                          Select Service*
                        </option>
                        <option value="tourist">Tourist Visa</option>
                        <option value="student">Student Visa</option>
                        <option value="work">Work Visa</option>
                        <option value="business">Business Visa</option>
                      </select>
                    </div>
                    <div className="relative">
                      <LuPlane className="w-4 h-4 text-[#dca124] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select
                        defaultValue=""
                        required
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] text-[#374151] focus:outline-none focus:border-[#083b26]"
                      >
                        <option value="" disabled>
                          Preferred Destination*
                        </option>
                        <option value="canada">Canada</option>
                        <option value="uk">United Kingdom</option>
                        <option value="australia">Australia</option>
                        <option value="bangladesh">Bangladesh</option>
                      </select>
                    </div>
                  </div>

                  <div className="relative">
                    <FiMessageSquare className="w-4 h-4 text-[#9ca3af] absolute left-3.5 top-3.5" />
                    <textarea
                      rows={4}
                      placeholder="Your Message (Optional)"
                      className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#e5e7eb] bg-[#fdfbf7] focus:outline-none focus:border-[#083b26]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-linear-to-r from-[#d49617] to-[#e6b33c] hover:from-[#c48812] hover:to-[#d9a62e] text-white font-bold text-sm py-3 rounded-lg shadow-sm transition-all cursor-pointer"
                  >
                    <span>Submit Enquiry</span>
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </FadeInUp>

        {/* Bottom Immediate Assistance Bar */}
        <FadeInUp>
          <div className="bg-[#f8f9f8] rounded-xl p-5 sm:p-6 border border-[#ece8df] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#e8f0eb] flex items-center justify-center shrink-0">
                <LuHeadphones className="w-6 h-6 text-[#083b26]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#083b26]">
                  Need Immediate Assistance?
                </h3>
                <p className="text-xs text-[#4b5563]">
                  Feel free to reach out to our support team.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-semibold text-[#083b26]">
              <a
                href="tel:+910000000000"
                className="inline-flex items-center gap-2 hover:text-[#dca124] transition-colors"
              >
                <FiPhone className="w-4 h-4 text-[#dca124]" />
                <span>+91 00000 00000</span>
              </a>
              <span className="text-[#d1d5db] hidden sm:inline">|</span>
              <a
                href="mailto:info@xyz.com"
                className="inline-flex items-center gap-2 hover:text-[#dca124] transition-colors"
              >
                <FiMail className="w-4 h-4 text-[#dca124]" />
                <span>info@xyz.com</span>
              </a>
            </div>
          </div>
        </FadeInUp>
      </div>
    </main>
  );
}

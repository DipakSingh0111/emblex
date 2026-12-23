import Image from "next/image";
import { LuEye } from "react-icons/lu";
import { TbTargetArrow } from "react-icons/tb";
import { FadeInUp } from "../ui/MotionPrimitives";

export interface MissionVisionBlock {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  image: string;
}

export interface MissionVisionSectionProps {
  mission: MissionVisionBlock;
  vision: MissionVisionBlock;
}

export default function MissionVisionSection({
  mission,
  vision,
}: MissionVisionSectionProps) {
  return (
    <main className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-14">
        <FadeInUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative h-[280px] sm:h-[340px] rounded-2xl overflow-hidden shadow-md">
                <Image
                  src={mission.image}
                  alt={`${mission.titlePrefix} ${mission.titleHighlight}`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="w-16 h-16 rounded-xl bg-[#eef3ef] flex items-center justify-center mb-4">
                <TbTargetArrow className="w-9 h-9 text-[#083b26]" />
              </div>
              <h2 className="text-3xl font-extrabold text-[#083b26] tracking-tight">
                {mission.titlePrefix}{" "}
                <span className="text-[#dca124] italic">
                  {mission.titleHighlight}
                </span>
              </h2>
              <div className="w-14 h-[2px] bg-[#dca124] my-3" />
              <p className="text-sm text-[#4b5563] leading-relaxed max-w-lg">
                {mission.description}
              </p>
            </div>
          </div>
        </FadeInUp>

        <FadeInUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="w-16 h-16 rounded-xl bg-[#eef3ef] flex items-center justify-center mb-4">
                <LuEye className="w-9 h-9 text-[#083b26]" />
              </div>
              <h2 className="text-3xl font-extrabold text-[#083b26] tracking-tight">
                {vision.titlePrefix}{" "}
                <span className="text-[#dca124] italic">
                  {vision.titleHighlight}
                </span>
              </h2>
              <div className="w-14 h-[2px] bg-[#dca124] my-3" />
              <p className="text-sm text-[#4b5563] leading-relaxed max-w-lg">
                {vision.description}
              </p>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative h-[280px] sm:h-[340px] rounded-2xl overflow-hidden shadow-md">
                <Image
                  src={vision.image}
                  alt={`${vision.titlePrefix} ${vision.titleHighlight}`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </main>
  );
}

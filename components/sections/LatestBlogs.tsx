import Image from "next/image";
import Link from "next/link";
import { LuCalendar } from "react-icons/lu";
import { FiArrowRight } from "react-icons/fi";

export interface BlogItem {
  id: string;
  category: string;
  date: string;
  title: string;
  image: string;
  href: string;
}

export interface LatestBlogsProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  items: BlogItem[];
}

export default function LatestBlogs({
  titlePrefix,
  titleHighlight,
  description,
  items,
}: LatestBlogsProps) {
  return (
    <section id="blogs" className="py-6 md:py-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#083b26] tracking-tight">
            {titlePrefix}{" "}
            <span className="text-[#dca124] italic">{titleHighlight}</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#4b5563]">
            {description}
          </p>
        </div>

        {/* 3 Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="group bg-[#fdfbf7] hover:bg-white rounded-xl overflow-hidden border border-[#f1ece1] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_28px_rgba(8,59,38,0.08)] transition-all duration-300 flex flex-col"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs mb-3">
                    <span className="bg-[#eaf1ec] text-[#083b26] font-semibold px-2.5 py-1 rounded">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#6b7280]">
                      <LuCalendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#083b26] leading-snug mb-3">
                    {item.title}
                  </h3>
                </div>

                <div>
                  <div className="w-8 h-[2px] bg-[#dca124] mb-3" />
                  <Link
                    href={`/blogs/${item.title.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-")}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#083b26] hover:text-[#dca124] transition-colors"
                  >
                    <span>Read More</span>
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import PageBanner from "../../components/layout/PageBanner";
import LatestBlogs from "../../components/sections/LatestBlogs";
import { FadeInUp } from "../../components/ui/MotionPrimitives";
import siteData from "../../lib/siteData";

export default function BlogsPage() {
  const { blogs } = siteData;
  const allBlogs = [
    ...blogs.items,
    ...blogs.items.map((item) => ({ ...item, id: `${item.id}-2` })),
  ];

  return (
    <>
      <PageBanner title="Blogs" breadcrumb="Blogs" />

      <FadeInUp>
        <LatestBlogs
          titlePrefix={blogs.titlePrefix}
          titleHighlight={blogs.titleHighlight}
          description={blogs.description}
          items={allBlogs}
        />
      </FadeInUp>

    </>
  );
}

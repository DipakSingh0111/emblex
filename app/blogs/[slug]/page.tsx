import { Suspense } from "react";
import TopBar from "../../../components/TopBar";
import Navbar from "../../../components/Navbar";
import PageBanner from "../../../components/PageBanner";
import BlogDetailSection from "../../../components/BlogDetailSection";
import Footer from "../../../components/Footer";
import siteData from "../../../lib/siteData";

function toSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

export function generateStaticParams() {
  return siteData.blogs.items.map((item) => ({
    slug: toSlug(item.title),
  }));
}

async function BlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { blogs } = siteData;
  const blog =
    blogs.items.find((b) => toSlug(b.title) === slug) ?? blogs.items[0];

  return (
    <>
      <PageBanner title="Blog Detail" breadcrumb={blog.title} />
      <BlogDetailSection blog={blog} recentBlogs={blogs.items} />
    </>
  );
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { topBar, navbar, footer } = siteData;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar {...topBar} />
      <Navbar {...navbar} />
      <Suspense fallback={<div className="min-h-[400px]" />}>
        <BlogDetailContent params={params} />
      </Suspense>
      <Footer {...footer} />
    </div>
  );
}

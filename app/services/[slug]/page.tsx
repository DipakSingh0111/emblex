import { Suspense } from "react";
import TopBar from "../../../components/TopBar";
import Navbar from "../../../components/Navbar";
import PageBanner from "../../../components/PageBanner";
import ServiceDetailSection from "../../../components/ServiceDetailSection";
import Footer from "../../../components/Footer";
import siteData from "../../../lib/siteData";

function toSlug(title: string) {
  return title.toLowerCase().trim().replace(/\s+/g, "-");
}

export function generateStaticParams() {
  return siteData.ourServices.items.map((item) => ({
    slug: toSlug(item.title),
  }));
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { ourServices } = siteData;
  const service =
    ourServices.items.find((s) => toSlug(s.title) === slug) ??
    ourServices.items[0];

  return (
    <>
      <PageBanner title="Services" breadcrumb={service.title} />
      <ServiceDetailSection
        title={service.title}
        description={service.description}
      />
    </>
  );
}

export default function ServiceDetailPage({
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
        <ServiceDetailContent params={params} />
      </Suspense>
      <Footer {...footer} />
    </div>
  );
}

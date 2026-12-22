import { Suspense } from "react";
import PageBanner from "../../../components/layout/PageBanner";
import ServiceDetailSection from "../../../components/sections/ServiceDetailSection";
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
    <>
                  <Suspense fallback={<div className="min-h-[400px]" />}>
        <ServiceDetailContent params={params} />
      </Suspense>
          </>
  );
}

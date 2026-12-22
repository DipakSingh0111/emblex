import { Suspense } from "react";
import PageBanner from "../../../components/layout/PageBanner";
import DestinationDetailSection from "../../../components/sections/DestinationDetailSection";
import siteData from "../../../lib/siteData";

function toSlug(name: string) {
  return name.toLowerCase().trim().replace(/\s+/g, "-");
}

export function generateStaticParams() {
  return siteData.ourDestinations.items.map((item) => ({
    slug: toSlug(item.country),
  }));
}

async function DestinationDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { ourDestinations } = siteData;
  const destination =
    ourDestinations.items.find((d) => toSlug(d.country) === slug) ??
    ourDestinations.items[0];

  return (
    <>
      <PageBanner title="Destinations Detail" breadcrumb={destination.country} />
      <DestinationDetailSection
        country={destination.country}
        allCountries={ourDestinations.items}
      />
    </>
  );
}

export default function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { topBar, navbar, footer } = siteData;

  return (
    <>
                  <Suspense fallback={<div className="min-h-[400px]" />}>
        <DestinationDetailContent params={params} />
      </Suspense>
          </>
  );
}

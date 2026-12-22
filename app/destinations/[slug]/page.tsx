import { Suspense } from "react";
import TopBar from "../../../components/TopBar";
import Navbar from "../../../components/Navbar";
import PageBanner from "../../../components/PageBanner";
import DestinationDetailSection from "../../../components/DestinationDetailSection";
import Footer from "../../../components/Footer";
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
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar {...topBar} />
      <Navbar {...navbar} />
      <Suspense fallback={<div className="min-h-[400px]" />}>
        <DestinationDetailContent params={params} />
      </Suspense>
      <Footer {...footer} />
    </div>
  );
}

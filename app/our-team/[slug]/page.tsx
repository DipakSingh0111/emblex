import { Suspense } from "react";
import PageBanner from "../../../components/layout/PageBanner";
import TeamDetailSection from "../../../components/sections/TeamDetailSection";
import siteData from "../../../lib/siteData";

function toSlug(name: string) {
  return name.toLowerCase().trim().replace(/\s+/g, "-");
}

export function generateStaticParams() {
  return siteData.teamPage.members.map((m) => ({
    slug: toSlug(m.name),
  }));
}

async function TeamDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { teamPage } = siteData;
  const member =
    teamPage.members.find((m) => toSlug(m.name) === slug) ??
    teamPage.members[0];

  return (
    <>
      <PageBanner title="Team Detail" breadcrumb={member.name} />
      <TeamDetailSection
        name={member.name}
        role={member.role}
        image={member.image}
      />
    </>
  );
}

export default function TeamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { topBar, navbar, footer } = siteData;

  return (
    <>
                  <Suspense fallback={<div className="min-h-[400px]" />}>
        <TeamDetailContent params={params} />
      </Suspense>
          </>
  );
}

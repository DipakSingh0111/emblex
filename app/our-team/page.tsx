import PageBanner from "../../components/layout/PageBanner";
import TeamSection from "../../components/sections/TeamSection";
import siteData from "../../lib/siteData";

export default function OurTeamPage() {
  const { topBar, navbar, teamPage, footer } = siteData;

  return (
    <>
                  <PageBanner
        title={teamPage.bannerTitle}
        breadcrumb={teamPage.bannerBreadcrumb}
      />
      <TeamSection
        titlePrefix={teamPage.titlePrefix}
        titleHighlight={teamPage.titleHighlight}
        description={teamPage.description}
        members={teamPage.members}
      />
          </>
  );
}

import PageBanner from "../../components/layout/PageBanner";
import AwardsSection from "../../components/sections/AwardsSection";
import siteData from "../../lib/siteData";

export default function AwardsPage() {
  const { topBar, navbar, awardsPage, footer } = siteData;

  return (
    <>
                  <PageBanner
        title={awardsPage.bannerTitle}
        breadcrumb={awardsPage.bannerBreadcrumb}
      />
      <AwardsSection
        titlePrefix={awardsPage.titlePrefix}
        titleHighlight={awardsPage.titleHighlight}
        description={awardsPage.description}
        items={awardsPage.items}
      />
          </>
  );
}

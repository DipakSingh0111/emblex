import PageBanner from "../../components/layout/PageBanner";
import MissionVisionSection from "../../components/sections/MissionVisionSection";
import siteData from "../../lib/siteData";

export default function MissionAndVisionPage() {
  const { topBar, navbar, missionAndVision, footer } = siteData;

  return (
    <>
                  <PageBanner
        title={missionAndVision.bannerTitle}
        breadcrumb={missionAndVision.bannerBreadcrumb}
      />
      <MissionVisionSection
        mission={missionAndVision.mission}
        vision={missionAndVision.vision}
      />
          </>
  );
}

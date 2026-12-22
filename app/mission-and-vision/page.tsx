import TopBar from "../../components/TopBar";
import Navbar from "../../components/Navbar";
import PageBanner from "../../components/PageBanner";
import MissionVisionSection from "../../components/MissionVisionSection";
import Footer from "../../components/Footer";
import siteData from "../../lib/siteData";

export default function MissionAndVisionPage() {
  const { topBar, navbar, missionAndVision, footer } = siteData;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar
        tagline={topBar.tagline}
        email={topBar.email}
        phone={topBar.phone}
        socials={topBar.socials}
      />
      <Navbar
        brandName={navbar.brandName}
        brandSubtitle={navbar.brandSubtitle}
        links={navbar.links}
        cta={navbar.cta}
      />
      <PageBanner
        title={missionAndVision.bannerTitle}
        breadcrumb={missionAndVision.bannerBreadcrumb}
      />
      <MissionVisionSection
        mission={missionAndVision.mission}
        vision={missionAndVision.vision}
      />
      <Footer
        brandName={footer.brandName}
        brandSubtitle={footer.brandSubtitle}
        description={footer.description}
        socials={footer.socials}
        columns={footer.columns}
        contact={footer.contact}
        copyright={footer.copyright}
      />
    </div>
  );
}

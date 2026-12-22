import TopBar from "../../components/TopBar";
import Navbar from "../../components/Navbar";
import PageBanner from "../../components/PageBanner";
import TeamSection from "../../components/TeamSection";
import Footer from "../../components/Footer";
import siteData from "../../lib/siteData";

export default function OurTeamPage() {
  const { topBar, navbar, teamPage, footer } = siteData;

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
        title={teamPage.bannerTitle}
        breadcrumb={teamPage.bannerBreadcrumb}
      />
      <TeamSection
        titlePrefix={teamPage.titlePrefix}
        titleHighlight={teamPage.titleHighlight}
        description={teamPage.description}
        members={teamPage.members}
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

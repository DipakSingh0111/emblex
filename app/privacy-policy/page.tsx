import TopBar from "../../components/TopBar";
import Navbar from "../../components/Navbar";
import PageBanner from "../../components/PageBanner";
import PolicySection from "../../components/PolicySection";
import Footer from "../../components/Footer";
import siteData from "../../lib/siteData";

export default function PrivacyPolicyPage() {
  const { topBar, navbar, privacyPolicyPage, footer } = siteData;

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
        title={privacyPolicyPage.bannerTitle}
        breadcrumb={privacyPolicyPage.bannerBreadcrumb}
      />
      <PolicySection
        titlePrefix={privacyPolicyPage.titlePrefix}
        titleHighlight={privacyPolicyPage.titleHighlight}
        description={privacyPolicyPage.description}
        lastUpdated={privacyPolicyPage.lastUpdated}
        sections={privacyPolicyPage.sections}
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

import TopBar from "../../components/TopBar";
import Navbar from "../../components/Navbar";
import PageBanner from "../../components/PageBanner";
import ContactSection from "../../components/ContactSection";
import Footer from "../../components/Footer";
import siteData from "../../lib/siteData";

export default function ContactPage() {
  const { topBar, navbar, contactPage, footer } = siteData;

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
        title={contactPage.bannerTitle}
        breadcrumb={contactPage.bannerBreadcrumb}
      />
      <ContactSection
        titlePrefix={contactPage.titlePrefix}
        titleHighlight={contactPage.titleHighlight}
        description={contactPage.description}
        image={contactPage.image}
        services={contactPage.services}
        office={contactPage.office}
        phone={contactPage.phone}
        email={contactPage.email}
        mapTitle={contactPage.mapTitle}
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

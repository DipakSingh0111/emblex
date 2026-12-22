import TopBar from "../../components/TopBar";
import Navbar from "../../components/Navbar";
import PageBanner from "../../components/PageBanner";
import GallerySection from "../../components/GallerySection";
import Footer from "../../components/Footer";
import siteData from "../../lib/siteData";

export default function GalleryPage() {
  const { topBar, navbar, galleryPage, footer } = siteData;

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
        title={galleryPage.bannerTitle}
        breadcrumb={galleryPage.bannerBreadcrumb}
      />
      <GallerySection
        titlePrefix={galleryPage.titlePrefix}
        titleHighlight={galleryPage.titleHighlight}
        description={galleryPage.description}
        items={galleryPage.items}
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

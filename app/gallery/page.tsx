import PageBanner from "../../components/layout/PageBanner";
import GallerySection from "../../components/sections/GallerySection";
import siteData from "../../lib/siteData";

export default function GalleryPage() {
  const { topBar, navbar, galleryPage, footer } = siteData;

  return (
    <>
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
          </>
  );
}

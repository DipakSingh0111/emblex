import PageBanner from "../../components/layout/PageBanner";
import ContactSection from "../../components/sections/ContactSection";
import siteData from "../../lib/siteData";

export default function ContactPage() {
  const { contactPage } = siteData;

  return (
    <>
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
    </>
  );
}

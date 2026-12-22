import PageBanner from "../../components/layout/PageBanner";
import EnquirySection from "../../components/sections/EnquirySection";
import siteData from "../../lib/siteData";

export default function EnquirePage() {
  const { topBar, navbar, footer } = siteData;

  return (
    <>
                  <PageBanner title="Enquire Now" breadcrumb="Enquire Now" />
      <EnquirySection />
          </>
  );
}

import PageBanner from "../../components/layout/PageBanner";
import FaqSection from "../../components/sections/FaqSection";
import CtaBanner from "../../components/sections/CtaBanner";
import siteData from "../../lib/siteData";

export default function FaqsPage() {
  const { topBar, navbar, faqs, ctaBanner, footer } = siteData;

  return (
    <>
                  <PageBanner title="FAQS" breadcrumb="FAQs" />
      <FaqSection
        eyebrow={faqs.eyebrow}
        titleLine1={faqs.titleLine1}
        titleLine2Highlight={faqs.titleLine2Highlight}
        description={faqs.description}
        image={faqs.image}
        items={faqs.items}
      />
      <div className="mb-10">
        <CtaBanner
          line1={ctaBanner.line1}
          line2Prefix={ctaBanner.line2Prefix}
          line2Highlight={ctaBanner.line2Highlight}
          line2Suffix={ctaBanner.line2Suffix}
          cta={ctaBanner.cta}
        />
      </div>
          </>
  );
}

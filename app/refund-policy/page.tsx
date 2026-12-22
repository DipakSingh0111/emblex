import PageBanner from "../../components/layout/PageBanner";
import PolicySection from "../../components/sections/PolicySection";
import siteData from "../../lib/siteData";

export default function RefundPolicyPage() {
  const { topBar, navbar, privacyPolicyPage, footer } = siteData;

  return (
    <>
                  <PageBanner title="Refund Policy" breadcrumb="Refund Policy" />
      <PolicySection
        titlePrefix="Refund"
        titleHighlight="Policy"
        description={privacyPolicyPage.description}
        lastUpdated={privacyPolicyPage.lastUpdated}
        sections={privacyPolicyPage.sections}
      />
          </>
  );
}

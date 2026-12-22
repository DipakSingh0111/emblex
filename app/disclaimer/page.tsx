import PageBanner from "../../components/layout/PageBanner";
import PolicySection from "../../components/sections/PolicySection";
import siteData from "../../lib/siteData";

export default function DisclaimerPage() {
  const { topBar, navbar, privacyPolicyPage, footer } = siteData;

  return (
    <>
                  <PageBanner title="Disclaimer" breadcrumb="Disclaimer" />
      <PolicySection
        titlePrefix="Legal"
        titleHighlight="Disclaimer"
        description={privacyPolicyPage.description}
        lastUpdated={privacyPolicyPage.lastUpdated}
        sections={privacyPolicyPage.sections}
      />
          </>
  );
}

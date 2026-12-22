import PageBanner from "../../components/layout/PageBanner";
import PolicySection from "../../components/sections/PolicySection";
import siteData from "../../lib/siteData";

export default function TermsAndConditionsPage() {
  const { topBar, navbar, privacyPolicyPage, footer } = siteData;

  return (
    <>
                  <PageBanner
        title="Terms & Conditions"
        breadcrumb="Terms & Conditions"
      />
      <PolicySection
        titlePrefix="Terms &"
        titleHighlight="Conditions"
        description={privacyPolicyPage.description}
        lastUpdated={privacyPolicyPage.lastUpdated}
        sections={privacyPolicyPage.sections}
      />
          </>
  );
}

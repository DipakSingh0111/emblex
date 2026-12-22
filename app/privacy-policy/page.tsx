import PageBanner from "../../components/layout/PageBanner";
import PolicySection from "../../components/sections/PolicySection";
import siteData from "../../lib/siteData";

export default function PrivacyPolicyPage() {
  const { topBar, navbar, privacyPolicyPage, footer } = siteData;

  return (
    <>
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
          </>
  );
}

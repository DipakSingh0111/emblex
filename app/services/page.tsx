import PageBanner from "../../components/layout/PageBanner";
import OurServices from "../../components/sections/OurServices";
import CtaBanner from "../../components/sections/CtaBanner";
import { FadeInUp } from "../../components/ui/MotionPrimitives";
import siteData from "../../lib/siteData";

export default function ServicesPage() {
  const { topBar, navbar, ourServices, ctaBanner, footer } = siteData;

  return (
    <>
                  <PageBanner title="Services" breadcrumb="Services" />

      <FadeInUp>
        <OurServices
          eyebrow={ourServices.eyebrow}
          titleLine1={ourServices.titleLine1}
          titleLine2Prefix={ourServices.titleLine2Prefix}
          titleLine2Highlight={ourServices.titleLine2Highlight}
          description={ourServices.description}
          items={ourServices.items}
        />
      </FadeInUp>

      <FadeInUp className="mb-10">
        <CtaBanner
          line1={ctaBanner.line1}
          line2Prefix={ctaBanner.line2Prefix}
          line2Highlight={ctaBanner.line2Highlight}
          line2Suffix={ctaBanner.line2Suffix}
          cta={ctaBanner.cta}
        />
      </FadeInUp>

          </>
  );
}

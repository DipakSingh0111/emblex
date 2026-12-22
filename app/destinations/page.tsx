import PageBanner from "../../components/layout/PageBanner";
import OurDestinations from "../../components/sections/OurDestinations";
import { FadeInUp } from "../../components/ui/MotionPrimitives";
import siteData from "../../lib/siteData";

export default function DestinationsPage() {
  const { topBar, navbar, ourDestinations, footer } = siteData;
  const allDestinations = [
    ...ourDestinations.items,
    ...ourDestinations.items.map((item) => ({
      ...item,
      id: `${item.id}-2`,
    })),
  ];

  return (
    <>
                  <PageBanner title="Destinations" breadcrumb="Destinations" />

      <FadeInUp>
        <OurDestinations
          eyebrow={ourDestinations.eyebrow}
          titleLine1={ourDestinations.titleLine1}
          titleLine2Prefix={ourDestinations.titleLine2Prefix}
          titleLine2Highlight={ourDestinations.titleLine2Highlight}
          cta={ourDestinations.cta}
          items={allDestinations}
        />
      </FadeInUp>

          </>
  );
}

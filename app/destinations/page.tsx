import TopBar from "../../components/TopBar";
import Navbar from "../../components/Navbar";
import PageBanner from "../../components/PageBanner";
import OurDestinations from "../../components/OurDestinations";
import Footer from "../../components/Footer";
import { FadeInUp } from "../../components/MotionPrimitives";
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
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar
        tagline={topBar.tagline}
        email={topBar.email}
        phone={topBar.phone}
        socials={topBar.socials}
      />
      <Navbar
        brandName={navbar.brandName}
        brandSubtitle={navbar.brandSubtitle}
        links={navbar.links}
        cta={navbar.cta}
      />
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

      <Footer
        brandName={footer.brandName}
        brandSubtitle={footer.brandSubtitle}
        description={footer.description}
        socials={footer.socials}
        columns={footer.columns}
        contact={footer.contact}
        copyright={footer.copyright}
      />
    </div>
  );
}

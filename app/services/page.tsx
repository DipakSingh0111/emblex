import TopBar from "../../components/TopBar";
import Navbar from "../../components/Navbar";
import PageBanner from "../../components/PageBanner";
import OurServices from "../../components/OurServices";
import CtaBanner from "../../components/CtaBanner";
import Footer from "../../components/Footer";
import { FadeInUp } from "../../components/MotionPrimitives";
import siteData from "../../lib/siteData";

export default function ServicesPage() {
  const { topBar, navbar, ourServices, ctaBanner, footer } = siteData;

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

import TopBar from "../../components/TopBar";
import Navbar from "../../components/Navbar";
import PageBanner from "../../components/PageBanner";
import FaqSection from "../../components/FaqSection";
import CtaBanner from "../../components/CtaBanner";
import Footer from "../../components/Footer";
import siteData from "../../lib/siteData";

export default function FaqsPage() {
  const { topBar, navbar, faqs, ctaBanner, footer } = siteData;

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

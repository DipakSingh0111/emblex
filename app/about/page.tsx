import TopBar from "../../components/TopBar";
import Navbar from "../../components/Navbar";
import PageBanner from "../../components/PageBanner";
import AboutSection from "../../components/AboutSection";
import WhyChooseUs from "../../components/WhyChooseUs";
import CtaBanner from "../../components/CtaBanner";
import Testimonials from "../../components/Testimonials";
import Footer from "../../components/Footer";
import { FadeInUp } from "../../components/MotionPrimitives";
import siteData from "../../lib/siteData";

export default function AboutPage() {
  const {
    topBar,
    navbar,
    aboutSection,
    whyChooseUs,
    ctaBanner,
    testimonials,
    footer,
  } = siteData;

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
      <PageBanner title="About Us" breadcrumb="About" />

      <FadeInUp>
        <AboutSection
          eyebrow={aboutSection.eyebrow}
          titleLine1={aboutSection.titleLine1}
          titleLine2Prefix={aboutSection.titleLine2Prefix}
          titleLine2Highlight={aboutSection.titleLine2Highlight}
          description={aboutSection.description}
          statsCount={aboutSection.statsCount}
          statsLabel={aboutSection.statsLabel}
          badgeText={aboutSection.badgeText}
          leftImage={aboutSection.leftImage}
          rightImage={aboutSection.rightImage}
          features={aboutSection.features}
        />
      </FadeInUp>

      <FadeInUp>
        <WhyChooseUs
          eyebrow={whyChooseUs.eyebrow}
          titleLine1={whyChooseUs.titleLine1}
          titleLine2Prefix={whyChooseUs.titleLine2Prefix}
          titleLine2Highlight={whyChooseUs.titleLine2Highlight}
          description={whyChooseUs.description}
          image={whyChooseUs.image}
          imageAlt={whyChooseUs.imageAlt}
          features={whyChooseUs.features}
        />
      </FadeInUp>

      <FadeInUp>
        <CtaBanner
          line1={ctaBanner.line1}
          line2Prefix={ctaBanner.line2Prefix}
          line2Highlight={ctaBanner.line2Highlight}
          line2Suffix={ctaBanner.line2Suffix}
          cta={ctaBanner.cta}
        />
      </FadeInUp>

      <FadeInUp>
        <Testimonials
          eyebrow={testimonials.eyebrow}
          titlePrefix={testimonials.titlePrefix}
          titleHighlight={testimonials.titleHighlight}
          items={testimonials.items}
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

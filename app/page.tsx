import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ServiceCards from "../components/ServiceCards";
import AboutSection from "../components/AboutSection";
import OurServices from "../components/OurServices";
import OurDestinations from "../components/OurDestinations";
import WhyChooseUs from "../components/WhyChooseUs";
import CtaBanner from "../components/CtaBanner";
import Testimonials from "../components/Testimonials";
import LatestBlogs from "../components/LatestBlogs";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";
import { FadeInUp } from "../components/MotionPrimitives";
import siteData from "../data/siteData.json";

export default function Home() {
  const {
    topBar,
    navbar,
    hero,
    serviceCards,
    aboutSection,
    ourServices,
    ourDestinations,
    whyChooseUs,
    ctaBanner,
    testimonials,
    blogs,
    faqs,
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
      <HeroSection
        backgroundImage={hero.backgroundImage}
        backgroundAlt={hero.backgroundAlt}
        titlePrefix={hero.titlePrefix}
        titleMain={hero.titleMain}
        titleHighlight={hero.titleHighlight}
        titleSuffix={hero.titleSuffix}
        services={hero.services}
        description={hero.description}
        cta={hero.cta}
      />
      <FadeInUp delay={0.05}>
        <ServiceCards cards={serviceCards} />
      </FadeInUp>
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
        <OurServices
          eyebrow={ourServices.eyebrow}
          titleLine1={ourServices.titleLine1}
          titleLine2Prefix={ourServices.titleLine2Prefix}
          titleLine2Highlight={ourServices.titleLine2Highlight}
          description={ourServices.description}
          items={ourServices.items}
        />
      </FadeInUp>
      <FadeInUp>
        <OurDestinations
          eyebrow={ourDestinations.eyebrow}
          titleLine1={ourDestinations.titleLine1}
          titleLine2Prefix={ourDestinations.titleLine2Prefix}
          titleLine2Highlight={ourDestinations.titleLine2Highlight}
          cta={ourDestinations.cta}
          items={ourDestinations.items}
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
      <FadeInUp>
        <LatestBlogs
          titlePrefix={blogs.titlePrefix}
          titleHighlight={blogs.titleHighlight}
          description={blogs.description}
          items={blogs.items}
        />
      </FadeInUp>
      <FadeInUp>
        <FaqSection
          eyebrow={faqs.eyebrow}
          titleLine1={faqs.titleLine1}
          titleLine2Highlight={faqs.titleLine2Highlight}
          description={faqs.description}
          image={faqs.image}
          items={faqs.items}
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

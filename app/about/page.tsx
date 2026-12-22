import PageBanner from "../../components/layout/PageBanner";
import AboutSection from "../../components/sections/AboutSection";
import WhyChooseUs from "../../components/sections/WhyChooseUs";
import CtaBanner from "../../components/sections/CtaBanner";
import Testimonials from "../../components/sections/Testimonials";
import { FadeInUp } from "../../components/ui/MotionPrimitives";
import siteData from "../../lib/siteData";

export default function AboutPage() {
  const {
    aboutSection,
    whyChooseUs,
    ctaBanner,
    testimonials,
  } = siteData;

  return (
    <>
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

    </>
  );
}

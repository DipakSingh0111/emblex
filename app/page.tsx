import HeroSection from "../components/sections/HeroSection";
import ServiceCards from "../components/sections/ServiceCards";
import AboutSection from "../components/sections/AboutSection";
import OurServices from "../components/sections/OurServices";
import OurDestinations from "../components/sections/OurDestinations";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import CtaBanner from "../components/sections/CtaBanner";
import Testimonials from "../components/sections/Testimonials";
import LatestBlogs from "../components/sections/LatestBlogs";
import FaqSection from "../components/sections/FaqSection";
import { FadeInUp } from "../components/ui/MotionPrimitives";
import { sectionProps } from "../types/site";

export default function Home() {
  return (
    <>
                  <HeroSection {...sectionProps.hero} />
      <FadeInUp delay={0.05}>
        <ServiceCards {...sectionProps.serviceCards} />
      </FadeInUp>
      <FadeInUp>
        <AboutSection {...sectionProps.aboutSection} />
      </FadeInUp>
      <FadeInUp>
        <OurServices {...sectionProps.ourServices} />
      </FadeInUp>
      <FadeInUp>
        <OurDestinations {...sectionProps.ourDestinations} />
      </FadeInUp>
      <FadeInUp>
        <WhyChooseUs {...sectionProps.whyChooseUs} />
      </FadeInUp>
      <FadeInUp>
        <CtaBanner {...sectionProps.ctaBanner} />
      </FadeInUp>
      <FadeInUp>
        <Testimonials {...sectionProps.testimonials} />
      </FadeInUp>
      <FadeInUp>
        <LatestBlogs {...sectionProps.blogs} />
      </FadeInUp>
      <FadeInUp>
        <FaqSection {...sectionProps.faqs} />
      </FadeInUp>
          </>
  );
}

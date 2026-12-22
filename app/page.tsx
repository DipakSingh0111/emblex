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
import { sectionProps } from "../types/site";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar {...sectionProps.topBar} />
      <Navbar {...sectionProps.navbar} />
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
      <Footer {...sectionProps.footer} />
    </div>
  );
}

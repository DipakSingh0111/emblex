import rawData from "../data/siteData.json";

const sections = rawData.categories.Emblex.sections;

export const sectionProps = {
  topBar: sections.TopBar.variants.EmblexTopBar1,
  navbar: sections.Navbar.variants.EmblexNavbar1,
  pageBanner: sections.PageBanner.variants.EmblexPageBanner1,
  hero: sections.HeroSection.variants.EmblexHeroSection1,
  serviceCards: sections.ServiceCards.variants.EmblexServiceCards1,
  aboutSection: sections.AboutSection.variants.EmblexAboutSection1,
  ourServices: sections.OurServices.variants.EmblexOurServices1,
  ourDestinations: sections.OurDestinations.variants.EmblexOurDestinations1,
  whyChooseUs: sections.WhyChooseUs.variants.EmblexWhyChooseUs1,
  ctaBanner: sections.CtaBanner.variants.EmblexCtaBanner1,
  testimonials: sections.Testimonials.variants.EmblexTestimonials1,
  blogs: sections.LatestBlogs.variants.EmblexLatestBlogs1,
  faqs: sections.FaqSection.variants.EmblexFaqSection1,
  missionAndVision: sections.MissionVisionSection.variants.EmblexMissionVision1,
  awardsPage: sections.AwardsSection.variants.EmblexAwards1,
  galleryPage: sections.GallerySection.variants.EmblexGallery1,
  teamPage: sections.TeamSection.variants.EmblexTeam1,
  contactPage: sections.ContactPage.variants.EmblexContactPage1,
  privacyPolicyPage: sections.PrivacyPolicyPage.variants.EmblexPrivacyPolicy1,
  enquiryPage: sections.EnquiryPage.variants.EmblexEnquiryPage1,
  footer: sections.Footer.variants.EmblexFooter1,
};

export type SiteData = typeof rawData;
export type SectionPropsMap = typeof sectionProps;

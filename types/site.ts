import rawData from "../data/siteData.json";

export interface SocialLink {
  name: string;
  href: string;
  label: string;
}

export interface TopBarProps {
  tagline: string;
  email: string;
  phone: string;
  socials: SocialLink[];
}

export interface NavLinkItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavbarProps {
  brandName: string;
  brandSubtitle: string;
  links: NavLinkItem[];
  cta: { label: string; href: string };
  resourceLinks?: { label: string; href: string }[];
}

export interface HeroSectionProps {
  backgroundImage: string;
  backgroundAlt: string;
  titlePrefix: string;
  titleMain: string;
  titleHighlight: string;
  titleSuffix?: string;
  services: string[];
  description: string;
  cta: { label: string; href: string };
}

export interface ServiceCardItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface ServiceCardsProps {
  cards: ServiceCardItem[];
}

export interface AboutFeature {
  id: string;
  icon: string;
  label: string;
}

export interface AboutSectionProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleLine2Highlight: string;
  description: string;
  statsCount: string;
  statsLabel: string;
  badgeText: string;
  leftImage: string;
  rightImage: string;
  features: AboutFeature[];
}

export interface OurServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  href: string;
}

export interface OurServicesProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleLine2Highlight: string;
  description: string;
  items: OurServiceItem[];
}

export interface DestinationItem {
  id: string;
  country: string;
  flag: string;
  visas: string[];
}

export interface OurDestinationsProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleLine2Highlight: string;
  cta: { label: string; href: string };
  items: DestinationItem[];
}

export interface WhyChooseFeature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface WhyChooseUsProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleLine2Highlight: string;
  description: string;
  image: string;
  imageAlt: string;
  features: WhyChooseFeature[];
}

export interface CtaBannerProps {
  line1: string;
  line2Prefix: string;
  line2Highlight: string;
  line2Suffix: string;
  cta: { label: string; href: string };
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  initials: string;
  rating: number;
  quote: string;
}

export interface TestimonialsProps {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  items: TestimonialItem[];
}

export interface TestimonialsGridSectionProps {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  items: TestimonialItem[];
}

export interface BlogItem {
  id: string;
  category: string;
  date: string;
  title: string;
  image: string;
  href: string;
}

export interface LatestBlogsProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  items: BlogItem[];
}

export interface BlogDetailProps {
  blog: BlogItem;
  recentBlogs: BlogItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqSectionProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2Highlight: string;
  description: string;
  image: string;
  items: FaqItem[];
}

export interface FooterProps {
  brandName: string;
  brandSubtitle: string;
  description: string;
  socials: SocialLink[];
  columns: { title: string; links: { label: string; href: string }[] }[];
  contact: { title: string; address: string; phone: string; email: string };
  copyright: string;
}

export interface PageBannerProps {
  title: string;
  breadcrumb: string;
  backgroundImage?: string;
}

export interface MissionVisionBlock {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  image: string;
}

export interface MissionVisionSectionProps {
  mission: MissionVisionBlock;
  vision: MissionVisionBlock;
}

export interface AwardItem {
  id: string;
  title: string;
  year: string;
  image: string;
}

export interface AwardsSectionProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  items: AwardItem[];
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
}

export interface GallerySectionProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  items: GalleryItem[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface TeamSectionProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  members: TeamMember[];
}

export interface TeamDetailProps {
  name: string;
  role: string;
  image: string;
}

export interface ServiceDetailProps {
  title: string;
  description: string;
  image?: string;
}

export interface DestinationDetailProps {
  country: string;
  allCountries: { id: string; country: string }[];
  image?: string;
}

export interface ContactSectionProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  image: string;
  services: string[];
  office: { title: string; address: string };
  phone: { title: string; lines: string[] };
  email: { title: string; lines: string[] };
  mapTitle: string;
}

export interface PolicyItem {
  title: string;
  body: string;
}

export interface PolicySectionProps {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  lastUpdated: string;
  sections: PolicyItem[];
}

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

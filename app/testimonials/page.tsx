import PageBanner from "../../components/layout/PageBanner";
import TestimonialsGridSection from "../../components/sections/TestimonialsGridSection";
import siteData from "../../lib/siteData";

export default function TestimonialsPage() {
  const { topBar, navbar, testimonials, footer } = siteData;

  return (
    <>
                  <PageBanner title="Testimonials" breadcrumb="Testimonials" />
      <TestimonialsGridSection
        eyebrow={testimonials.eyebrow}
        titlePrefix={testimonials.titlePrefix}
        titleHighlight={testimonials.titleHighlight}
        items={testimonials.items}
      />
          </>
  );
}

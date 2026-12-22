import TopBar from "../../components/TopBar";
import Navbar from "../../components/Navbar";
import PageBanner from "../../components/PageBanner";
import LatestBlogs from "../../components/LatestBlogs";
import Footer from "../../components/Footer";
import { FadeInUp } from "../../components/MotionPrimitives";
import siteData from "../../lib/siteData";

export default function BlogsPage() {
  const { topBar, navbar, blogs, footer } = siteData;
  const allBlogs = [
    ...blogs.items,
    ...blogs.items.map((item) => ({ ...item, id: `${item.id}-2` })),
  ];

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
      <PageBanner title="Blogs" breadcrumb="Blogs" />

      <FadeInUp>
        <LatestBlogs
          titlePrefix={blogs.titlePrefix}
          titleHighlight={blogs.titleHighlight}
          description={blogs.description}
          items={allBlogs}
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

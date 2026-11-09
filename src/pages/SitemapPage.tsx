import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const sections = [
  {
    title: "Main Pages",
    links: [
      { to: "/", label: "Home — Mattress Size Chart" },
      { to: "/compare", label: "Compare Mattress Sizes" },
      { to: "/calculator", label: "Room Size Calculator" },
      { to: "/quiz", label: "Mattress Size Quiz" },
    ],
  },
  {
    title: "Mattress Size Guides",
    links: [
      { to: "/king-size-bed-dimensions", label: "King Size Bed Dimensions" },
      { to: "/california-king-size-bed-dimensions", label: "California King Size Bed Dimensions" },
      { to: "/queen-size-bed-dimensions", label: "Queen Size Bed Dimensions" },
      { to: "/full-size-bed-dimensions", label: "Full/Double Size Bed Dimensions" },
      { to: "/twin-size-bed-dimensions", label: "Twin Size Bed Dimensions" },
      { to: "/twin-xl-size-bed-dimensions", label: "Twin XL Size Bed Dimensions" },
    ],
  },
  {
    title: "Resources",
    links: [
      { to: "/faq", label: "Frequently Asked Questions" },
      { to: "/how-to-use", label: "How to Use Our Tools" },
      { to: "/about", label: "About Us" },
      { to: "/blog", label: "Mattress and Room Planning Blog" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/privacy", label: "Privacy Policy" },
      { to: "/terms", label: "Terms of Service" },
    ],
  },
];

const SitemapPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/sitemap" />
        <title>Sitemap — King Size Bed Dimensions</title>
        <meta name="description" content="Find mattress size guides, comparison tools, room planning articles and site policies." />
        
        <meta property="og:title" content="Sitemap — King Size Bed Dimensions" />
        <meta property="og:description" content="Browse all pages on King Size Bed Dimensions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/sitemap" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kingsizebeddimensions.com" },
              { "@type": "ListItem", position: 2, name: "Sitemap", item: "https://www.kingsizebeddimensions.com/sitemap" },
            ],
          })}
        </script>
      </Helmet>
      <Header />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Sitemap
            </h1>
            <p className="text-muted-foreground mb-12">
              Find the bed size guides, room planning tools and site policies in one place.
            </p>

            <div className="space-y-10">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2 className="font-serif text-xl font-bold text-foreground mb-4 border-b border-border pb-2">
                    {section.title}
                  </h2>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          className="text-accent hover:underline hover:text-accent/80 transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SitemapPage;

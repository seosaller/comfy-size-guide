import { Helmet } from "react-helmet-async";

interface FAQItem {
  question: string;
  answer: string;
}

interface AIOverviewProps {
  sizeName: string;
  widthInches: number;
  lengthInches: number;
  widthCm: number;
  lengthCm: number;
  surfaceAreaSqIn: number;
  surfaceAreaSqFt: number;
  minRoomSize: string;
  bestFor: string[];
  description: string;
  faqs: FAQItem[];
  relatedSizes?: { name: string; width: number; length: number; description: string }[];
}

const AIOverview = ({
  sizeName,
  widthInches,
  lengthInches,
  widthCm,
  lengthCm,
  surfaceAreaSqIn,
  surfaceAreaSqFt,
  minRoomSize,
  bestFor,
  description,
  faqs,
  relatedSizes = [],
}: AIOverviewProps) => {
  const siteBase = "https://www.kingsizebeddimensions.com";
  const pageSlug = `${sizeName.toLowerCase().replace(/\s+/g, "-").replace("/", "")}-size-bed-dimensions`;
  const pageUrl = `${siteBase}/${pageSlug}`;

  // JSON-LD Schema for WebPage with isPartOf
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageUrl,
    url: pageUrl,
    name: `${sizeName} Size Bed Dimensions — Complete Guide`,
    description: description,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${siteBase}/#website`,
      name: "King Size Bed Dimensions",
      url: siteBase,
    },
    about: {
      "@type": "Thing",
      name: `${sizeName} Size Mattress`,
      description: `Standard ${sizeName.toLowerCase()} mattress measuring ${widthInches}" × ${lengthInches}" (${widthCm} × ${lengthCm} cm)`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["[aria-label='Quick Facts Overview']"],
    },
    lastReviewed: "2026-03-22",
    inLanguage: "en-US",
  };

  // JSON-LD Schema for Article
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${sizeName} Size Bed Dimensions — Complete Guide`,
    description: description,
    author: {
      "@type": "Organization",
      name: "King Size Bed Dimensions",
      url: siteBase,
    },
    publisher: {
      "@type": "Organization",
      name: "King Size Bed Dimensions",
      url: siteBase,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };

  // JSON-LD Schema for FAQ
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  // JSON-LD Schema for Breadcrumb
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteBase,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Bed Sizes",
        item: `${siteBase}/compare`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${sizeName} Size`,
        item: pageUrl,
      },
    ],
  };

  const widthFeet = (widthInches / 12).toFixed(1);
  const lengthFeet = (lengthInches / 12).toFixed(1);

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* AI Overview Section - Optimized for AI Search Engines */}
      <section 
        className="bg-gradient-to-br from-accent/5 via-primary/5 to-secondary/10 rounded-xl sm:rounded-2xl border border-accent/20 p-4 sm:p-6 md:p-8 mb-8 sm:mb-12"
        aria-label="Quick Facts Overview"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <h2 className="font-serif text-lg sm:text-xl md:text-2xl font-bold text-foreground">
            Quick Answer: {sizeName} Bed Dimensions
          </h2>
        </div>

        {/* Key Facts Box - AI Optimized */}
        <div className="bg-background/80 backdrop-blur-sm rounded-xl p-3 sm:p-5 mb-4 sm:mb-6 border border-border/50">
          <p className="text-sm sm:text-base text-foreground leading-relaxed mb-3 sm:mb-4">
            A <strong>{sizeName.toLowerCase()} size bed</strong> measures <strong>{widthInches} inches wide by {lengthInches} inches long</strong> ({widthCm} × {lengthCm} cm), 
            offering {surfaceAreaSqIn.toLocaleString()} square inches of sleeping space. 
            {description}
          </p>
          
          {/* Dimensions Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mt-3 sm:mt-4">
            <div className="text-center p-2 sm:p-3 bg-muted/30 rounded-lg">
              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide">Inches</p>
              <p className="font-bold text-sm sm:text-base text-foreground">{widthInches}" × {lengthInches}"</p>
            </div>
            <div className="text-center p-2 sm:p-3 bg-muted/30 rounded-lg">
              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide">Feet</p>
              <p className="font-bold text-sm sm:text-base text-foreground">{widthFeet}' × {lengthFeet}'</p>
            </div>
            <div className="text-center p-2 sm:p-3 bg-muted/30 rounded-lg">
              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide">Centimeters</p>
              <p className="font-bold text-sm sm:text-base text-foreground">{widthCm} × {lengthCm} cm</p>
            </div>
            <div className="text-center p-2 sm:p-3 bg-muted/30 rounded-lg">
              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide">Surface Area</p>
              <p className="font-bold text-sm sm:text-base text-foreground">{surfaceAreaSqFt} sq ft</p>
            </div>
          </div>
        </div>

        {/* Key Considerations */}
        <div className="mb-6">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-accent rounded-full" />
            Key Considerations
          </h3>
          <ul className="space-y-2 text-foreground">
            <li className="flex items-start gap-2">
              <span className="text-accent font-bold">•</span>
              <span><strong>Room Size:</strong> Minimum bedroom size of {minRoomSize} recommended for comfortable movement around the bed.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent font-bold">•</span>
              <span><strong>Best For:</strong> {bestFor.join(", ")}.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent font-bold">•</span>
              <span><strong>Bed Frame:</strong> Bed frames add 2-5 inches to overall dimensions, so measure your frame as well.</span>
            </li>
          </ul>
        </div>

        {/* Related Sizes */}
        {relatedSizes.length > 0 && (
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-accent rounded-full" />
              Other Bed Sizes to Consider
            </h3>
            <ul className="space-y-2 text-foreground">
              {relatedSizes.map((size, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>{size.name}:</strong> {size.width}" W × {size.length}" L ({size.description})</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* FAQ Section */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-accent rounded-full" />
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details 
                key={index} 
                className="group bg-background/60 rounded-lg border border-border/50 overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer p-3 sm:p-4 font-medium text-sm sm:text-base text-foreground hover:bg-muted/30 transition-colors">
                  <span className="pr-2">{faq.question}</span>
                  <span className="text-accent group-open:rotate-180 transition-transform flex-shrink-0">▼</span>
                </summary>
                <div className="p-3 sm:p-4 pt-0 text-sm sm:text-base text-muted-foreground border-t border-border/50">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AIOverview;

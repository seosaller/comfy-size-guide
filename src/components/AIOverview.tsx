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
  // JSON-LD Schema for Product (Mattress)
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${sizeName} Size Mattress`,
    description: description,
    category: "Mattress",
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Width",
        value: `${widthInches} inches (${widthCm} cm)`,
      },
      {
        "@type": "PropertyValue",
        name: "Length",
        value: `${lengthInches} inches (${lengthCm} cm)`,
      },
      {
        "@type": "PropertyValue",
        name: "Surface Area",
        value: `${surfaceAreaSqIn.toLocaleString()} sq in (${surfaceAreaSqFt} sq ft)`,
      },
      {
        "@type": "PropertyValue",
        name: "Minimum Room Size",
        value: minRoomSize,
      },
    ],
  };

  // JSON-LD Schema for FAQ
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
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
        item: "https://www.kingsizebeddimensions.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Bed Sizes",
        item: "https://www.kingsizebeddimensions.com/compare",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${sizeName} Size`,
        item: `https://www.kingsizebeddimensions.com/${sizeName.toLowerCase().replace(/\s+/g, "-").replace("/", "")}-size-bed-dimensions`,
      },
    ],
  };

  const widthFeet = (widthInches / 12).toFixed(1);
  const lengthFeet = (lengthInches / 12).toFixed(1);

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {/* AI Overview Section - Optimized for AI Search Engines */}
      <section 
        className="bg-gradient-to-br from-accent/5 via-primary/5 to-secondary/10 rounded-2xl border border-accent/20 p-6 md:p-8 mb-12"
        aria-label="Quick Facts Overview"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground">
            Quick Answer: {sizeName} Bed Dimensions
          </h2>
        </div>

        {/* Key Facts Box - AI Optimized */}
        <div className="bg-background/80 backdrop-blur-sm rounded-xl p-5 mb-6 border border-border/50">
          <p className="text-foreground leading-relaxed mb-4">
            A <strong>{sizeName.toLowerCase()} size bed</strong> measures <strong>{widthInches} inches wide by {lengthInches} inches long</strong> ({widthCm} × {lengthCm} cm), 
            offering {surfaceAreaSqIn.toLocaleString()} square inches of sleeping space. 
            {description}
          </p>
          
          {/* Dimensions Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Inches</p>
              <p className="font-bold text-foreground">{widthInches}" × {lengthInches}"</p>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Feet</p>
              <p className="font-bold text-foreground">{widthFeet}' × {lengthFeet}'</p>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Centimeters</p>
              <p className="font-bold text-foreground">{widthCm} × {lengthCm} cm</p>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Surface Area</p>
              <p className="font-bold text-foreground">{surfaceAreaSqFt} sq ft</p>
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
                <summary className="flex items-center justify-between cursor-pointer p-4 font-medium text-foreground hover:bg-muted/30 transition-colors">
                  <span>{faq.question}</span>
                  <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="p-4 pt-0 text-muted-foreground border-t border-border/50">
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

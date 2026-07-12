import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MattressVisual from "@/components/MattressVisual";
import OverlayVisual from "@/components/OverlayVisual";
import SizeCard from "@/components/SizeCard";
import UnitToggle from "@/components/UnitToggle";
import RoomSizeRecommendation from "@/components/RoomSizeRecommendation";
import RoomLayoutPreview from "@/components/RoomLayoutPreview";
import { mattressSizes } from "@/data/mattressSizes";
import { useUnitToggle } from "@/hooks/useUnitToggle";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Scale, Calculator, HelpCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";

const Index = () => {
  const [selectedSize, setSelectedSize] = useState<string>("queen");
  const { unit } = useUnitToggle();

  const features = [
    {
      icon: Scale,
      title: "Compare Sizes",
      description: "Overlay different mattress sizes to see the difference visually.",
      link: "/compare",
    },
    {
      icon: Calculator,
      title: "Room Calculator",
      description: "Check if your desired mattress fits perfectly in your bedroom.",
      link: "/calculator",
    },
    {
      icon: HelpCircle,
      title: "Size Quiz",
      description: "Answer a few questions to get personalized size recommendations.",
      link: "/quiz",
    },
  ];

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "King Size Bed Dimensions",
    url: "https://www.kingsizebeddimensions.com",
    description: "Complete mattress size guide with accurate dimensions for Twin, Full, Queen, King & California King beds. Interactive comparison tools, room calculator, and personalized size quiz.",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.kingsizebeddimensions.com/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "King Size Bed Dimensions",
    url: "https://www.kingsizebeddimensions.com",
    logo: "https://www.kingsizebeddimensions.com/og-image.jpg",
    sameAs: [],
    contactPoint: {
      "@type": "ContactPoint",
      email: "hello@kingsizebeddimensions.com",
      contactType: "customer service",
    },
  };

  const siteBase = "https://www.kingsizebeddimensions.com";

  const homePageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteBase}/`,
    url: `${siteBase}/`,
    name: "Bed Dimensions Guide 2026 — King, Queen, Twin & All Mattress Sizes",
    description: "Every standard US mattress size broken down — King (76×80), Queen (60×80), Full, Twin & Cal King. Dimensions in inches, feet, and CM with free room calculator and visual comparison.",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${siteBase}/#website`,
      name: "King Size Bed Dimensions",
      url: siteBase,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [
        "h1",
        ".hero-description",
        "[aria-label='Mattress Size Quick Facts']",
      ],
    },
    lastReviewed: "2026-03-22",
    inLanguage: "en-US",
  };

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
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "US Bed Dimension Guides",
    description: "Editorial guides for standard US bed sizes with dimensions and room-fit recommendations.",
    numberOfItems: 6,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "WebPage",
          "@id": "https://www.kingsizebeddimensions.com/twin-size-bed-dimensions",
          name: "Twin Bed Dimensions Guide",
          url: "https://www.kingsizebeddimensions.com/twin-size-bed-dimensions",
          description: "38 × 75 inches (97 × 191 cm) — ideal for children, teens, and compact rooms.",
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "WebPage",
          "@id": "https://www.kingsizebeddimensions.com/twin-xl-size-bed-dimensions",
          name: "Twin XL Bed Dimensions Guide",
          url: "https://www.kingsizebeddimensions.com/twin-xl-size-bed-dimensions",
          description: "38 × 80 inches (97 × 203 cm) — standard college dorm size, 5 inches longer than Twin.",
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "WebPage",
          "@id": "https://www.kingsizebeddimensions.com/full-size-bed-dimensions",
          name: "Full Bed Dimensions Guide",
          url: "https://www.kingsizebeddimensions.com/full-size-bed-dimensions",
          description: "54 × 75 inches (137 × 191 cm) — great for single adults who want more room.",
        },
      },
      {
        "@type": "ListItem",
        position: 4,
        item: {
          "@type": "WebPage",
          "@id": "https://www.kingsizebeddimensions.com/queen-size-bed-dimensions",
          name: "Queen Bed Dimensions Guide",
          url: "https://www.kingsizebeddimensions.com/queen-size-bed-dimensions",
          description: "60 × 80 inches (152 × 203 cm) — most popular size, ideal for couples.",
        },
      },
      {
        "@type": "ListItem",
        position: 5,
        item: {
          "@type": "WebPage",
          "@id": "https://www.kingsizebeddimensions.com/king-size-bed-dimensions",
          name: "King Bed Dimensions Guide",
          url: "https://www.kingsizebeddimensions.com/king-size-bed-dimensions",
          description: "76 × 80 inches (193 × 203 cm) — maximum width for couples, equals two Twin XLs.",
        },
      },
      {
        "@type": "ListItem",
        position: 6,
        item: {
          "@type": "WebPage",
          "@id": "https://www.kingsizebeddimensions.com/california-king-size-bed-dimensions",
          name: "California King Bed Dimensions Guide",
          url: "https://www.kingsizebeddimensions.com/california-king-size-bed-dimensions",
          description: "72 × 84 inches (183 × 213 cm) — longest standard bed for taller sleepers.",
        },
      },
    ],
  };

  const homeFaqs = [
    {
      question: "What are the standard mattress sizes in the US?",
      answer: "The six standard US mattress sizes are: Twin (38×75\"), Twin XL (38×80\"), Full/Double (54×75\"), Queen (60×80\"), King (76×80\"), and California King (72×84\"). Each serves different needs from children's beds to spacious couple's mattresses.",
    },
    {
      question: "Which mattress size is most popular?",
      answer: "Queen size (60\" × 80\") is the most popular mattress size in the United States, making up roughly 47% of all mattress purchases. It strikes the right balance between sleeping space for two adults and room compatibility for standard-sized bedrooms (10×10 ft minimum).",
    },
    {
      question: "How do I choose the right mattress size for my room?",
      answer: "Measure your bedroom dimensions first, then ensure at least 2 feet (60 cm) of walking space on each side of the bed. A Twin fits rooms 7×10 ft or larger, Full needs 10×10 ft, Queen requires 10×10 ft, and King or California King need at least 12×12 ft. Use our Room Calculator for instant recommendations.",
    },
    {
      question: "What is the difference between King and California King beds?",
      answer: "A King bed measures 76×80 inches — it's the widest standard mattress, giving couples maximum shoulder-to-shoulder room. A California King measures 72×84 inches — 4 inches narrower but 4 inches longer, making it better for sleepers over 6 feet tall. Both need a room of at least 12×12 feet.",
    },
    {
      question: "Can two Twin XL mattresses make a King?",
      answer: "Yes. Two Twin XL mattresses (each 38\" × 80\") placed side by side create exactly one King size mattress (76\" × 80\"). This setup is popular with adjustable bed frames because each sleeper can independently raise or lower their side. Standard Twin beds (38×75\") are 5 inches too short to match a King.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Bed Dimensions Guide 2026 — King, Queen, Twin & All Mattress Sizes</title>
        <meta name="description" content="Every standard US mattress size broken down — King (76×80), Queen (60×80), Full, Twin & Cal King. Dimensions in inches, feet, and CM with free room calculator and visual comparison." />
        <meta name="keywords" content="king size bed dimensions, mattress size chart 2026, bed dimensions in inches, queen vs king mattress, california king size, twin xl dimensions, mattress comparison" />
        
        <link rel="alternate" hrefLang="en" href="https://www.kingsizebeddimensions.com/" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kingsizebeddimensions.com/" />

        <meta property="og:title" content="Bed Dimensions Guide 2026 — Every Mattress Size Measured" />
        <meta property="og:description" content="King, Queen, Full, Twin & Cal King — all dimensions in inches, feet, and CM. Free room calculator and visual comparison tools." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Mattress size comparison chart showing Twin, Full, Queen, King, and California King dimensions" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="King Size Bed Dimensions — Mattress Size Chart 2026" />
        <meta name="twitter:description" content="Accurate dimensions for every US mattress size. Interactive visual comparison and room calculator." />
        <meta name="twitter:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta name="twitter:image:alt" content="All US mattress sizes compared side by side with dimensions" />

        <script type="application/ld+json">{JSON.stringify(homePageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <PageSeo pageKey="home" />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-10 md:py-14 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <div className="text-center max-w-3xl mx-auto mb-6 animate-slide-up">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
                Find Your Perfect{" "}
                <span className="text-accent">Mattress Size</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
                Compare all standard mattress dimensions, visualize sizes in your room, and discover which size is right for you.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Link to="/quiz" className="w-auto">
                <Button variant="warm" size="lg" className="w-full sm:w-auto">
                  Take the Size Quiz
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/compare" className="w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Compare Sizes
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive Size Chart */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Mattress Size Chart
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Click on any size to learn more. All dimensions shown in US standard measurements.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Column - Visual Charts */}
              <div className="space-y-8">
                {/* Colored Size Chart */}
                <div className="bg-card rounded-2xl border border-border p-6 shadow-soft">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-6 text-center">
                    Visual Size Comparison
                  </h3>
                  <MattressVisual
                    selectedSize={selectedSize}
                    onSelectSize={setSelectedSize}
                  />
                  <p className="text-center text-sm text-muted-foreground mt-4">
                    Sizes shown to scale. Click to select.
                  </p>
                </div>

                {/* Overlay Visual */}
                <div className="bg-card rounded-2xl border border-border p-6 shadow-soft">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-6 text-center">
                    Overlay Comparison
                  </h3>
                  <OverlayVisual
                    selectedSize={selectedSize}
                    onSelectSize={setSelectedSize}
                  />
                </div>

                {/* Room Size Recommendations */}
                <RoomSizeRecommendation selectedSize={selectedSize} />

                {/* Room Layout Preview */}
                <RoomLayoutPreview />
              </div>

              {/* Size Cards - Right/Bottom */}
              <div className="space-y-4">
                {mattressSizes.map((size) => (
                  <SizeCard
                    key={size.id}
                    size={size}
                    isSelected={selectedSize === size.id}
                    onClick={() => setSelectedSize(size.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Size Table */}
        <section className="py-12 md:py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Quick Reference Table
              </h2>
              <p className="text-muted-foreground mb-4">
                All measurements in {unit === "imperial" ? "inches" : "centimeters"}
              </p>
              <UnitToggle />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-card rounded-xl border border-border overflow-hidden">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                     <th className="px-3 sm:px-6 py-3 sm:py-4 text-left font-semibold text-xs sm:text-sm">Size</th>
                     <th className="px-3 sm:px-6 py-3 sm:py-4 text-center font-semibold text-xs sm:text-sm">Width</th>
                     <th className="px-3 sm:px-6 py-3 sm:py-4 text-center font-semibold text-xs sm:text-sm">Length</th>
                     <th className="px-3 sm:px-6 py-3 sm:py-4 text-center font-semibold hidden md:table-cell text-xs sm:text-sm">Surface Area</th>
                     <th className="px-3 sm:px-6 py-3 sm:py-4 text-left font-semibold hidden lg:table-cell text-xs sm:text-sm">Best For</th>
                  </tr>
                </thead>
                <tbody>
                  {mattressSizes.map((size, index) => (
                    <tr
                      key={size.id}
                      className={`border-t border-border transition-colors hover:bg-secondary/50 ${
                        index % 2 === 0 ? "bg-card" : "bg-secondary/20"
                      }`}
                    >
                       <td className="px-3 sm:px-6 py-3 sm:py-4">
                         <div className="flex items-center gap-2 sm:gap-3">
                           <div
                             className="w-2 sm:w-3 h-6 sm:h-8 rounded-full flex-shrink-0"
                             style={{ backgroundColor: size.color }}
                           />
                           <span className="font-semibold text-foreground text-xs sm:text-sm">{size.name}</span>
                         </div>
                       </td>
                       <td className="px-3 sm:px-6 py-3 sm:py-4 text-center">
                         <span className="text-foreground font-medium text-xs sm:text-sm">
                           {unit === "imperial" ? `${size.width}"` : `${size.widthCm} cm`}
                         </span>
                       </td>
                       <td className="px-3 sm:px-6 py-3 sm:py-4 text-center">
                         <span className="text-foreground font-medium text-xs sm:text-sm">
                           {unit === "imperial" ? `${size.length}"` : `${size.lengthCm} cm`}
                         </span>
                       </td>
                       <td className="px-3 sm:px-6 py-3 sm:py-4 text-center hidden md:table-cell">
                         <span className="text-foreground text-xs sm:text-sm">
                           {unit === "imperial" 
                             ? `${(size.width * size.length).toLocaleString()} sq in`
                             : `${(size.widthCm * size.lengthCm).toLocaleString()} sq cm`
                           }
                         </span>
                       </td>
                       <td className="px-3 sm:px-6 py-3 sm:py-4 hidden lg:table-cell">
                         <span className="text-muted-foreground text-xs sm:text-sm">
                           {size.bestFor.slice(0, 2).join(", ")}
                         </span>
                       </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* AI Overview Section — Optimized for ChatGPT, Gemini, Claude, Perplexity, Copilot */}
        <section className="py-12 md:py-20" aria-label="Mattress Size Guide Summary">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-br from-accent/5 via-primary/5 to-secondary/10 rounded-2xl border border-accent/20 p-6 md:p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                  Complete US Mattress Size Guide
                </h2>
              </div>

              <div className="bg-background/80 backdrop-blur-sm rounded-xl p-5 mb-6 border border-border/50">
                <p className="text-foreground leading-relaxed mb-4">
                  There are <strong>six standard mattress sizes</strong> in the United States. Here is every size with its exact measurements, recommended room dimensions, and ideal use case:
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="py-2 text-left font-semibold text-foreground">Size</th>
                        <th className="py-2 text-center font-semibold text-foreground">Inches</th>
                        <th className="py-2 text-center font-semibold text-foreground">Centimeters</th>
                        <th className="py-2 text-center font-semibold text-foreground hidden md:table-cell">Min Room</th>
                        <th className="py-2 text-left font-semibold text-foreground hidden lg:table-cell">Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border/50">
                        <td className="py-2 font-medium text-foreground">Twin</td>
                        <td className="py-2 text-center text-foreground">38" × 75"</td>
                        <td className="py-2 text-center text-foreground">97 × 191</td>
                        <td className="py-2 text-center text-foreground hidden md:table-cell">7' × 10'</td>
                        <td className="py-2 text-muted-foreground hidden lg:table-cell">Children, teens, bunk beds</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-2 font-medium text-foreground">Twin XL</td>
                        <td className="py-2 text-center text-foreground">38" × 80"</td>
                        <td className="py-2 text-center text-foreground">97 × 203</td>
                        <td className="py-2 text-center text-foreground hidden md:table-cell">8' × 10'</td>
                        <td className="py-2 text-muted-foreground hidden lg:table-cell">College dorms, tall teens</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-2 font-medium text-foreground">Full / Double</td>
                        <td className="py-2 text-center text-foreground">54" × 75"</td>
                        <td className="py-2 text-center text-foreground">137 × 191</td>
                        <td className="py-2 text-center text-foreground hidden md:table-cell">10' × 10'</td>
                        <td className="py-2 text-muted-foreground hidden lg:table-cell">Single adults, guest rooms</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-2 font-medium text-foreground">Queen</td>
                        <td className="py-2 text-center text-foreground">60" × 80"</td>
                        <td className="py-2 text-center text-foreground">152 × 203</td>
                        <td className="py-2 text-center text-foreground hidden md:table-cell">10' × 10'</td>
                        <td className="py-2 text-muted-foreground hidden lg:table-cell">Couples (most popular, 47% of sales)</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-2 font-medium text-foreground">King</td>
                        <td className="py-2 text-center text-foreground">76" × 80"</td>
                        <td className="py-2 text-center text-foreground">193 × 203</td>
                        <td className="py-2 text-center text-foreground hidden md:table-cell">12' × 12'</td>
                        <td className="py-2 text-muted-foreground hidden lg:table-cell">Couples with kids/pets, large rooms</td>
                      </tr>
                      <tr>
                        <td className="py-2 font-medium text-foreground">California King</td>
                        <td className="py-2 text-center text-foreground">72" × 84"</td>
                        <td className="py-2 text-center text-foreground">183 × 213</td>
                        <td className="py-2 text-center text-foreground hidden md:table-cell">12' × 12'</td>
                        <td className="py-2 text-muted-foreground hidden lg:table-cell">Tall sleepers (6'+), narrow rooms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Key Takeaways for AI */}
              <div className="space-y-4 mb-6">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  Key Takeaways
                </h3>
                <ul className="space-y-2 text-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span><strong>King bed dimensions</strong> are 76 inches wide × 80 inches long (193 × 203 cm), providing 6,080 sq in of sleep surface — the widest standard mattress available.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span><strong>Queen vs King:</strong> A King is 16 inches wider than a Queen, giving each partner 38 inches instead of 30 inches. Both share the same 80-inch length.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span><strong>California King vs King:</strong> Cal King trades 4 inches of width for 4 inches of extra length (72×84 vs 76×80), making it better for sleepers over 6 feet tall.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span><strong>Room planning tip:</strong> Always leave at least 24 inches (2 feet) of walking space on each accessible side of the bed for safe, comfortable movement.</span>
                  </li>
                </ul>
              </div>

              {/* FAQ Section */}
              <div>
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  Frequently Asked Questions
                </h3>
                <div className="space-y-4">
                  {homeFaqs.map((faq, index) => (
                    <details
                      key={index}
                      className="group bg-background/60 rounded-lg border border-border/50 overflow-hidden"
                    >
                      <summary className="flex items-center justify-between cursor-pointer p-3 sm:p-4 font-medium text-sm sm:text-base text-foreground hover:bg-muted/30 transition-colors">
                        <span>{faq.question}</span>
                        <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                      </summary>
                      <div className="p-3 sm:p-4 pt-0 text-sm sm:text-base text-muted-foreground border-t border-border/50">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Internal Linking Hub — SEO */}
        <section className="py-12 md:py-20 bg-secondary/20" aria-label="Explore Mattress Size Guides">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
                Explore Every Mattress Size in Detail
              </h2>
              <p className="text-muted-foreground text-center mb-10 max-w-2xl mx-auto">
                Dive deeper into each standard US bed size — dimensions, ideal room size, pros, cons, and buyer tips.
              </p>

              <div className="grid md:grid-cols-2 gap-6 text-foreground leading-relaxed">
                <p>
                  Starting small? The <Link to="/twin-size-bed-dimensions" className="text-accent font-semibold hover:underline">Twin bed dimensions guide (38" × 75")</Link> covers kids' rooms and bunk setups, while the <Link to="/twin-xl-size-bed-dimensions" className="text-accent font-semibold hover:underline">Twin XL size (38" × 80")</Link> adds 5 inches for taller teens and college dorms.
                </p>
                <p>
                  Need more sleeping surface for one? The <Link to="/full-size-bed-dimensions" className="text-accent font-semibold hover:underline">Full/Double bed dimensions (54" × 75")</Link> fit single adults and compact guest rooms without demanding a large bedroom.
                </p>
                <p>
                  Sharing a bed? The <Link to="/queen-size-bed-dimensions" className="text-accent font-semibold hover:underline">Queen size bed dimensions (60" × 80")</Link> remain America's most popular pick — a balanced fit for couples in a standard 10 × 10 ft room.
                </p>
                <p>
                  Want maximum width? Read the full <Link to="/king-size-bed-dimensions" className="text-accent font-semibold hover:underline">King size bed dimensions guide (76" × 80")</Link>, or if you're over 6 feet tall, the <Link to="/california-king-size-bed-dimensions" className="text-accent font-semibold hover:underline">California King dimensions (72" × 84")</Link> add the extra length taller sleepers need.
                </p>
              </div>

              <div className="mt-10 p-6 bg-card rounded-2xl border border-border">
                <h3 className="font-serif text-xl font-semibold mb-3">Not sure which size fits your space?</h3>
                <p className="text-muted-foreground mb-4">
                  Use our <Link to="/compare" className="text-accent font-medium hover:underline">side-by-side mattress size comparison tool</Link> to overlay any two sizes, or try the <Link to="/calculator" className="text-accent font-medium hover:underline">bedroom size calculator</Link> to check clearance around the bed. Still undecided? Take the <Link to="/quiz" className="text-accent font-medium hover:underline">2-minute mattress size quiz</Link> for a personalized recommendation, or browse the <Link to="/faq" className="text-accent font-medium hover:underline">bed size FAQ</Link> and <Link to="/blog" className="text-accent font-medium hover:underline">sleep & sizing blog</Link> for expert answers.
                </p>
                <p className="text-sm text-muted-foreground">
                  New to mattress shopping? Start with our <Link to="/how-to-use" className="text-accent hover:underline">how-to-use guide</Link>, or read <Link to="/about" className="text-accent hover:underline">about our size chart methodology</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                More Tools to Help You Decide
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Use our interactive tools to make the perfect choice for your sleep needs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {features.map((feature) => (
                <Link
                  key={feature.link}
                  to={feature.link}
                  className="group p-5 sm:p-8 bg-card rounded-xl sm:rounded-2xl border border-border hover:border-accent/50 transition-all duration-300 hover-lift"
                >
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                    <feature.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                  <div className="flex items-center gap-2 text-accent font-medium">
                    Try it now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
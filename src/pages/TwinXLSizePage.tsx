import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import AIOverview from "@/components/AIOverview";
import TableOfContents from "@/components/TableOfContents";
import { getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ruler, Users, Home, Check } from "lucide-react";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";

const TwinXLSizePage = () => {
  const size = getMattressSizeById("twin-xl")!;
  
  const features = [
    "38 inches wide × 80 inches long (96.5 cm × 203 cm)",
    "Equivalent to 3,040 square inches or ~19,613 sq cm of sleeping surface",
    "5 inches (12.7 cm) longer than a standard Twin mattress",
    "Shares the same 80-inch length as Queen and King mattresses",
    "Recommended minimum room size: 8' × 10' (2.4 m × 3.0 m)",
  ];

  const prosAndCons = {
    pros: [
      "Extra 5 inches of legroom compared to standard Twin — critical for sleepers over 5'5\"",
      "Universal college dorm mattress size across North America",
      "Compatible with adjustable bed bases for zero-gravity or incline sleeping",
      "Two Twin XLs side by side create a standard King (76\" × 80\") — perfect split-King setup",
      "More budget-friendly than Full, Queen, or King options",
    ],
    cons: [
      "At 38 inches wide, it only provides single-sleeper capacity",
      "Not practical for couples or co-sleeping with pets",
      "Fewer bedding and sheet options compared to Queen or King sizes",
      "Twin XL-specific fitted sheets required — standard Twin sheets won't fit the extra length",
      "Requires a dedicated 80-inch bed frame; a standard 75-inch Twin frame is too short",
    ],
  };

  const faqs = [
    {
      question: "What are the exact dimensions of a Twin XL mattress?",
      answer: "A Twin XL mattress measures exactly 38 inches wide by 80 inches long, which equals approximately 96.5 cm × 203 cm in metric. It offers 3,040 square inches (about 21.1 square feet) of total sleeping surface — identical width to a standard Twin but with an additional 5 inches of length.",
    },
    {
      question: "What is the difference between a Twin and a Twin XL bed?",
      answer: "The only difference is length: a Twin XL is 80 inches long versus 75 inches for a standard Twin — a 5-inch (12.7 cm) gain. Both share the same 38-inch width. This extra length makes Twin XL ideal for taller teens, college students, and adults who would otherwise have their feet hanging off a regular Twin.",
    },
    {
      question: "Why is Twin XL the standard mattress size for college dorms?",
      answer: "Universities adopted the Twin XL as the dorm standard because average heights have increased over the decades. The 80-inch length accommodates students up to about 6'4\" comfortably, while the narrow 38-inch width allows two beds to fit in compact dorm rooms with enough floor space for desks and storage.",
    },
    {
      question: "Can you put two Twin XL mattresses together to make a King?",
      answer: "Yes — two Twin XL mattresses placed side by side measure exactly 76 inches × 80 inches, which is the standard King size. This is the basis of a 'split King' setup, commonly used with adjustable bed frames so each sleeper can independently adjust their side's incline and position.",
    },
    {
      question: "What size room do you need for a Twin XL bed?",
      answer: "A Twin XL bed requires a minimum room size of 8 feet × 10 feet (80 square feet or about 7.4 square meters). For comfortable movement, 24 inches of clearance on each accessible side is recommended. An ideal room size is 10 × 10 feet, leaving space for a nightstand, dresser, and walking paths.",
    },
    {
      question: "Do Twin XL sheets fit a regular Twin bed?",
      answer: "No — Twin XL sheets are designed for 38\" × 80\" mattresses and will be 5 inches too long for a standard Twin (38\" × 75\"). Conversely, regular Twin fitted sheets will be too short for a Twin XL and won't stay tucked properly. Always purchase bedding labeled specifically 'Twin XL' for a correct fit.",
    },
    {
      question: "What type of bed frame does a Twin XL require?",
      answer: "A Twin XL mattress requires a bed frame designed for its 80-inch length. A standard Twin frame (built for 75 inches) is too short and will leave the mattress unsupported at the foot. Look for frames specifically labeled Twin XL, adjustable bases, or platform beds that accommodate 38\" × 80\" dimensions.",
    },
  ];

  const relatedSizes = [
    { name: "Twin", width: 38, length: 75, description: "same width, 5 inches shorter" },
    { name: "Full/Double", width: 54, length: 75, description: "16 inches wider but 5 inches shorter" },
    { name: "Queen", width: 60, length: 80, description: "same length, 22 inches wider" },
    { name: "King", width: 76, length: 80, description: "equals two Twin XLs side by side" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Twin XL Bed Dimensions — 38×80 Inches, the College Dorm Standard (2026)</title>
        <meta name="description" content="Twin XL is 38×80 inches (97×203 cm) — same width as Twin but 5 inches longer. Default dorm mattress size. Two Twin XLs side by side equal one King. Room fit and sheet sizing covered." />
        <link rel="alternate" hrefLang="en" href="https://www.kingsizebeddimensions.com/twin-xl-size-bed-dimensions" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kingsizebeddimensions.com/twin-xl-size-bed-dimensions" />

        <meta property="og:title" content="Twin XL Bed Dimensions: 38 × 80 Inches — Dorm Standard" />
        <meta property="og:description" content="Twin XL beds are 38×80 inches — 5 inches longer than Twin. Standard dorm size. Two make a King." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/twin-xl-size-bed-dimensions" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Twin XL Bed Dimensions: 38 × 80 Inches" />
        <meta name="twitter:description" content="Twin XL beds are the college dorm standard. Two Twin XLs equal one King." />
        <meta name="twitter:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
      </Helmet>
      <PageSeo pageKey="twin-xl" />
      <Header />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="text-center mb-12">
            <div
              className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center"
              style={{ backgroundColor: `${size.color}30` }}
            >
              <div
                className="w-8 h-8 rounded-lg"
                style={{ backgroundColor: size.color }}
              />
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Twin XL Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The Twin XL mattress offers extra length for taller sleepers while maintaining the narrow width of a standard Twin.
            </p>
          </div>

          <TableOfContents items={[
            { id: "quick-answer", label: "Quick Answer & Key Facts" },
            { id: "visual", label: "Bed Size Visual" },
            { id: "specifications", label: "Twin XL Specifications" },
            { id: "dimensions", label: "Dimensions in All Units" },
            { id: "pros-cons", label: "Pros & Cons" },
            { id: "comparisons", label: "Size Comparisons" },
            { id: "recommendation", label: "Get a Recommendation" },
          ]} />

          {/* AI Overview Section */}
          <div id="quick-answer">
          <AIOverview
            sizeName="Twin XL"
            widthInches={38}
            lengthInches={80}
            widthCm={97}
            lengthCm={203}
            surfaceAreaSqIn={3040}
            surfaceAreaSqFt={21.1}
            minRoomSize="8' × 10' (80 sq ft / 7.4 m²)"
            bestFor={["College dorm rooms", "Tall teenagers & growing teens", "Single adults over 5'5\"", "Adjustable bed bases", "Split King configurations"]}
            description={`It shares the same 80-inch length as Queen and King mattresses, but at just 38 inches wide, it's designed for single sleepers only. The Twin XL is the universal college dorm mattress standard in North America. Two Twin XL mattresses side by side equal exactly one standard King size bed (76" × 80"), making it the foundation of split-King adjustable setups.`}
            faqs={faqs}
            relatedSizes={relatedSizes}
          />
          </div>

          {/* Bed Visual */}
          <div id="visual" className="flex justify-center mb-12">
            <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 shadow-soft overflow-x-hidden">
              <BedVisual size={size} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
              <Ruler className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Dimensions</h3>
              <p className="text-2xl font-bold text-foreground">38" × 80"</p>
              <p className="text-sm text-muted-foreground">97 × 203 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Tall teens, college students, adjustable beds</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
              <Home className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Min Room Size</h3>
              <p className="text-2xl font-bold text-foreground">8' × 10'</p>
              <p className="text-sm text-muted-foreground">80 sq ft</p>
            </div>
          </div>

          {/* Detailed Info */}
          <div id="specifications" className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="bg-card rounded-xl border border-border p-4 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Twin XL Size Specifications
              </h2>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div id="dimensions" className="bg-card rounded-xl border border-border p-4 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Dimensions in All Units
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Inches</span>
                  <span className="font-semibold text-foreground">38" × 80"</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Feet</span>
                  <span className="font-semibold text-foreground">3.17' × 6.67'</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Centimeters</span>
                  <span className="font-semibold text-foreground">97 × 203 cm</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Meters</span>
                  <span className="font-semibold text-foreground">0.97 × 2.03 m</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-muted-foreground">Surface Area</span>
                  <span className="font-semibold text-foreground">3,040 sq in / 21.1 sq ft</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pros and Cons */}
          <div id="pros-cons" className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="bg-green-500/5 rounded-xl border border-green-500/20 p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                ✓ Pros
              </h2>
              <ul className="space-y-3">
                {prosAndCons.pros.map((pro, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                    <span className="text-foreground">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-destructive/5 rounded-xl border border-destructive/20 p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                ✗ Cons
              </h2>
              <ul className="space-y-3">
                {prosAndCons.cons.map((con, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-destructive rounded-full mt-2" />
                    <span className="text-foreground">{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Internal Linking Section */}
          <div id="comparisons" className="bg-card rounded-xl border border-border p-4 sm:p-8 mb-12">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
              Twin XL vs Other Mattress Sizes
            </h2>
            <div className="prose prose-neutral max-w-none text-foreground leading-relaxed space-y-4">
              <p>
                The <Link to="/twin-xl-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin XL</Link> at 38" × 80" 
                is 5 inches longer than a standard <Link to="/twin-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin bed</Link> (38" × 75"), 
                making it the go-to mattress for college dorms and taller single sleepers. Two Twin XLs placed side by side create a{" "}
                <Link to="/king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">King size bed</Link> (76" × 80") — ideal for couples who want adjustable bases.
              </p>
              <p>
                If you need more width as a single sleeper, a{" "}
                <Link to="/full-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Full/Double mattress</Link> (54" × 75") 
                is 16 inches wider, though 5 inches shorter. For couples, a{" "}
                <Link to="/queen-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Queen bed</Link> (60" × 80") 
                offers the same length with much more shared width. Tall couples should also consider the{" "}
                <Link to="/california-king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">California King</Link> (72" × 84") for maximum legroom.
              </p>
              <p>
                See all sizes at a glance on our <Link to="/compare" className="text-accent underline underline-offset-2 hover:text-accent/80">bed size comparison page</Link> or check your room fit with the{" "}
                <Link to="/calculator" className="text-accent underline underline-offset-2 hover:text-accent/80">room calculator</Link>.
                Head to our <Link to="/" className="text-accent underline underline-offset-2 hover:text-accent/80">full mattress size guide</Link> for a quick rundown of every bed dimension.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div id="recommendation" className="bg-secondary/30 rounded-2xl p-5 sm:p-8 md:p-12 text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
              Not Sure If Twin XL Is Right For You?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Take our quick quiz to get personalized mattress size recommendations based on your needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/quiz">
                <Button variant="warm" size="lg">
                  Take the Size Quiz
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/compare">
                <Button variant="outline" size="lg">
                  Compare All Sizes
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TwinXLSizePage;
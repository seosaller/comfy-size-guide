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

const TwinSizePage = () => {
  const size = getMattressSizeById("twin")!;
  
  const features = [
    "38 inches wide × 75 inches long (97 cm × 191 cm)",
    "Equivalent to 2,850 square inches or ~18,387 sq cm of sleeping surface",
    "Smallest standard mattress size available in the US market",
    "Ideal maximum sleeper height: approximately 5'5\" (165 cm)",
    "5 inches shorter than a Twin XL (75\" vs 80\")",
    "Recommended minimum room size: 7' × 10' (70 sq ft or 6.5 m²)",
  ];

  const prosAndCons = {
    pros: [
      "Most affordable standard mattress size — lowest cost for mattress, frame, sheets, and accessories",
      "Fits in the smallest bedrooms — works in rooms as compact as 7 × 10 feet (70 sq ft)",
      "Perfect for children ages 3-12 who have outgrown a crib or toddler bed",
      "Ideal for bunk beds, trundle beds, daybeds, and loft bed configurations",
      "Lightest standard mattress — easiest to move, flip, rotate, and transport between rooms",
      "Two Twin beds in a shared room provide each child their own defined sleeping space",
    ],
    cons: [
      "At 38 inches wide, it's too narrow for most adults to sleep comfortably long-term",
      "75-inch length becomes restrictive for teenagers and adults over 5'5\" — feet may hang off the edge",
      "Not suitable for couples under any circumstance — designed exclusively for single sleepers",
      "Children in growth phases may outgrow it within a few years, requiring a replacement",
      "Standard Twin sheets (75\") won't fit a Twin XL (80\") — check sizing carefully when purchasing",
    ],
  };

  const faqs = [
    {
      question: "What are the exact dimensions of a Twin size bed?",
      answer: "A Twin size bed measures exactly 38 inches wide by 75 inches long, which equals 97 cm × 191 cm in metric. It provides 2,850 square inches (approximately 19.8 square feet or 1.8 square meters) of sleeping surface — the smallest standard mattress size available in the US market.",
    },
    {
      question: "Is a Twin bed big enough for an adult to sleep on?",
      answer: "A Twin bed can work for smaller adults under 5'5\", but most adults find the 38-inch width restrictive and the 75-inch length too short. Adults who move during sleep, sleep on their side, or are taller than 5'5\" should consider a Twin XL (38\" × 80\") for extra length or a Full (54\" × 75\") for extra width.",
    },
    {
      question: "What is the difference between a Twin and a Twin XL mattress?",
      answer: "Both Twin and Twin XL are 38 inches wide, but Twin XL is 5 inches longer at 80 inches versus 75 inches. This extra length makes Twin XL the standard for college dorms and suitable for taller teens and adults. Twin XL also shares the same 80-inch length as Queen and King mattresses.",
    },
    {
      question: "What size room do I need for a Twin bed?",
      answer: "A Twin bed requires a minimum room size of just 7 feet × 10 feet (70 square feet or about 6.5 square meters) — the smallest requirement of any standard mattress. This makes it ideal for children's rooms, small guest rooms, and multi-bed configurations like bunk beds in shared bedrooms.",
    },
    {
      question: "Can two Twin beds pushed together make a King bed?",
      answer: "Not quite. Two standard Twin mattresses side by side measure 76\" × 75\" — the correct King width but 5 inches too short. To create a proper King size (76\" × 80\"), you need two Twin XL mattresses (38\" × 80\" each). This is why split-King adjustable beds always use Twin XL, not standard Twin.",
    },
    {
      question: "What age is a Twin bed best suited for?",
      answer: "Twin beds are best for children ages 3 through early teens (roughly ages 3-13). Most children transition from a crib or toddler bed to a Twin around age 3-5. By the time they reach their teen years and growth spurts, many will benefit from upgrading to a Twin XL (for length) or Full (for width).",
    },
    {
      question: "Are Twin bed sheets the same as Twin XL sheets?",
      answer: "No — Twin sheets are designed for 38\" × 75\" mattresses, while Twin XL sheets fit 38\" × 80\" mattresses. Twin fitted sheets will be too short for a Twin XL and won't stay tucked. Twin XL sheets will be too loose on a standard Twin with excess fabric at the foot. Always verify the label before purchasing.",
    },
  ];

  const relatedSizes = [
    { name: "Twin XL", width: 38, length: 80, description: "same width, 5 inches longer" },
    { name: "Full/Double", width: 54, length: 75, description: "16 inches wider, same length" },
    { name: "Queen", width: 60, length: 80, description: "most popular for adults and couples" },
    { name: "King", width: 76, length: 80, description: "widest standard, equals two Twin XLs" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Twin Bed Dimensions — 38×75 Inches, Smallest Standard Size (2026)</title>
        <meta name="description" content="Twin mattresses measure 38×75 inches (97×191 cm). Best for kids ages 3–13, bunk beds, and tight spaces. Twin vs Twin XL differences, room requirements, and when to upgrade explained." />
        <link rel="alternate" hrefLang="en" href="https://www.kingsizebeddimensions.com/twin-size-bed-dimensions" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kingsizebeddimensions.com/twin-size-bed-dimensions" />

        <meta property="og:title" content="Twin Bed Dimensions: 38 × 75 Inches — Compact & Affordable" />
        <meta property="og:description" content="Twin beds measure 38×75 inches. Perfect for children, teens, bunk beds, and small rooms." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/twin-size-bed-dimensions" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Twin Bed Dimensions: 38 × 75 Inches" />
        <meta name="twitter:description" content="Twin beds are 38×75 inches — the most affordable standard size for kids and teens." />
        <meta name="twitter:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
      </Helmet>
      <PageSeo pageKey="twin" />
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
              Twin Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The Twin size mattress is the smallest standard mattress, perfect for children, teens, and compact spaces.
            </p>
          </div>

          <TableOfContents items={[
            { id: "quick-answer", label: "Quick Answer & Key Facts" },
            { id: "visual", label: "Bed Size Visual" },
            { id: "specifications", label: "Twin Size Specifications" },
            { id: "dimensions", label: "Dimensions in All Units" },
            { id: "pros-cons", label: "Pros & Cons" },
            { id: "comparisons", label: "Size Comparisons" },
            { id: "recommendation", label: "Get a Recommendation" },
          ]} />

          {/* AI Overview Section */}
          <div id="quick-answer">
          <AIOverview
            sizeName="Twin"
            widthInches={38}
            lengthInches={75}
            widthCm={97}
            lengthCm={191}
            surfaceAreaSqIn={2850}
            surfaceAreaSqFt={19.8}
            minRoomSize="7' × 10' (70 sq ft / 6.5 m²)"
            bestFor={["Children ages 3-12 transitioning from a crib", "Bunk beds, trundle beds, and loft configurations", "Small bedrooms and shared kids' rooms", "Daybeds and guest room secondary beds", "Budget-conscious single-sleeper setups"]}
            description={`The Twin is the smallest and most affordable standard mattress available at 38 inches wide by 75 inches long. It's designed primarily for children and young teens, fitting in rooms as compact as 7 × 10 feet. Note that the 75-inch length becomes limiting for sleepers over 5'5" — for taller individuals, the Twin XL (38" × 80") adds 5 critical inches of legroom at the same width.`}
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
              <p className="text-2xl font-bold text-foreground">38" × 75"</p>
              <p className="text-sm text-muted-foreground">97 × 191 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Children, teens, single sleepers</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
              <Home className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Min Room Size</h3>
              <p className="text-2xl font-bold text-foreground">7' × 10'</p>
              <p className="text-sm text-muted-foreground">70 sq ft</p>
            </div>
          </div>

          {/* Detailed Info */}
          <div id="specifications" className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="bg-card rounded-xl border border-border p-4 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Twin Size Specifications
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
                  <span className="font-semibold text-foreground">38" × 75"</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Feet</span>
                  <span className="font-semibold text-foreground">3.17' × 6.25'</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Centimeters</span>
                  <span className="font-semibold text-foreground">97 × 191 cm</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Meters</span>
                  <span className="font-semibold text-foreground">0.97 × 1.91 m</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-muted-foreground">Surface Area</span>
                  <span className="font-semibold text-foreground">2,850 sq in / 19.8 sq ft</span>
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
              Twin vs Other Bed Sizes
            </h2>
            <div className="prose prose-neutral max-w-none text-foreground leading-relaxed space-y-4">
              <p>
                The <Link to="/twin-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin mattress</Link> at 38" × 75" 
                is the most compact and affordable standard size. If your child is still growing or heading to college, the{" "}
                <Link to="/twin-xl-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin XL</Link> (38" × 80") 
                adds 5 inches of length at the same width — and it's the standard dorm room mattress size.
              </p>
              <p>
                Teens upgrading to a bigger bed often move to a{" "}
                <Link to="/full-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Full/Double bed</Link> (54" × 75"), 
                which is 16 inches wider. Adults and couples will generally want at least a{" "}
                <Link to="/queen-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Queen bed</Link> (60" × 80") 
                or a <Link to="/king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">King bed</Link> (76" × 80") for comfortable shared sleeping.
              </p>
              <p>
                Fun fact: two Twin beds side by side (76" × 75") are 5 inches shorter than a King, but two Twin XLs make an exact{" "}
                <Link to="/king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">King size mattress</Link>. 
                Explore our <Link to="/compare" className="text-accent underline underline-offset-2 hover:text-accent/80">mattress comparison chart</Link> or{" "}
                <Link to="/calculator" className="text-accent underline underline-offset-2 hover:text-accent/80">room calculator</Link> for more guidance.
                See all standard sizes at a glance on our <Link to="/" className="text-accent underline underline-offset-2 hover:text-accent/80">bed size chart homepage</Link>.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div id="recommendation" className="bg-secondary/30 rounded-2xl p-5 sm:p-8 md:p-12 text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
              Not Sure If Twin Size Is Right For You?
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

export default TwinSizePage;
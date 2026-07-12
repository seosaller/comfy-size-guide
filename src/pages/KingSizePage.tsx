import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import AIOverview from "@/components/AIOverview";
import TableOfContents from "@/components/TableOfContents";
import { mattressSizes, getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ruler, Users, Home, Check } from "lucide-react";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";

const KingSizePage = () => {
  const size = getMattressSizeById("king")!;
  
  const features = [
    "76 inches wide × 80 inches long (193 cm × 203 cm)",
    "Equivalent to 6,080 square inches or ~39,226 sq cm of sleeping surface",
    "Each partner gets 38 inches of personal width — same as a Twin XL",
    "Equals two Twin XL mattresses (38\" × 80\") placed side by side",
    "Largest standard mattress by width in the US market",
    "Recommended minimum room size: 12' × 12' (144 sq ft or 13.4 m²)",
  ];

  const prosAndCons = {
    pros: [
      "Maximum width among standard sizes — 76 inches gives each partner a full 38 inches of personal space",
      "Ideal for couples who co-sleep with children or pets without feeling cramped",
      "Significantly reduces motion transfer between partners due to generous surface area",
      "Split-King option available: two Twin XL mattresses on adjustable bases for independent movement",
      "Premium hotel-standard sleeping experience — most luxury hotels use King beds",
      "Accommodates all sleeping positions (side, back, stomach) without partner disturbance",
    ],
    cons: [
      "Requires a spacious bedroom — minimum 12 × 12 feet (144 sq ft) for comfortable movement",
      "Substantially more expensive than Queen for mattress, frame, sheets, and comforters",
      "Weighs 100-150 lbs depending on type — difficult to move through narrow hallways and doorways",
      "At 80 inches long, may not provide enough legroom for sleepers over 6'4\"",
      "Higher ongoing cost for replacement bedding, mattress protectors, and accessories",
    ],
  };

  const faqs = [
    {
      question: "What are the exact dimensions of a King size bed?",
      answer: "A standard King size bed (also called Eastern King) measures exactly 76 inches wide by 80 inches long, which equals 193 cm × 203 cm in metric. It provides 6,080 square inches (approximately 42.2 square feet or 3.9 square meters) of total sleeping surface — the widest standard mattress available.",
    },
    {
      question: "What is the difference between a King and a California King bed?",
      answer: "A King bed is 76 inches wide × 80 inches long, while a California King is 72 inches wide × 84 inches long. The King is 4 inches wider (better for couples wanting maximum side-by-side space), while the Cal King is 4 inches longer (better for taller sleepers over 6'2\"). The King has slightly more total surface area: 6,080 sq in vs 6,048 sq in.",
    },
    {
      question: "What size bedroom do I need for a King size bed?",
      answer: "A King bed requires a minimum room size of 12 feet × 12 feet (144 square feet or about 13.4 m²). For comfortable living with nightstands and a dresser, a 12 × 14-foot room is ideal. Always maintain at least 24 inches of clearance on each accessible side for walking paths and making the bed.",
    },
    {
      question: "Is a King bed the same as two Twin beds pushed together?",
      answer: "Not exactly. Two standard Twin mattresses side by side measure 76\" × 75\" — that's 5 inches shorter than a King (76\" × 80\"). However, two Twin XL mattresses (38\" × 80\" each) placed together equal exactly one King size bed at 76\" × 80\". This is the basis of split-King adjustable bed configurations.",
    },
    {
      question: "How heavy is a King size mattress?",
      answer: "King size mattresses typically weigh between 100 and 150 pounds depending on the construction type. Memory foam Kings tend to be heaviest at 130-150 lbs, hybrid models weigh 120-140 lbs, and innerspring models are lightest at 100-130 lbs. Factor this weight into delivery logistics and the structural capacity of your bed frame.",
    },
    {
      question: "Is a King bed worth the upgrade from a Queen?",
      answer: "If your bedroom is at least 12 × 12 feet, a King is a significant upgrade. Each partner gains 8 extra inches of personal width (38\" vs 30\" per person on a Queen). This is especially valuable for couples with different sleep schedules, restless sleepers, or families who co-sleep with children or pets.",
    },
    {
      question: "What is a Split King bed and how does it work?",
      answer: "A Split King uses two separate Twin XL mattresses (38\" × 80\" each) placed side by side on independent adjustable bases. This allows each partner to customize their sleeping position — one side can be elevated for reading while the other lies flat. The total dimensions remain 76\" × 80\", identical to a standard King.",
    },
  ];

  const relatedSizes = [
    { name: "California King", width: 72, length: 84, description: "4 inches narrower, 4 inches longer" },
    { name: "Queen", width: 60, length: 80, description: "16 inches narrower, same length" },
    { name: "Twin XL", width: 38, length: 80, description: "two make one King" },
    { name: "Full/Double", width: 54, length: 75, description: "22 inches narrower, 5 inches shorter" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>King Size Bed Dimensions — 76×80 Inches Measured & Explained (2026)</title>
        <meta name="description" content="A King bed is 76 inches wide and 80 inches long (193×203 cm). That's 6,080 sq inches of sleep surface — equal to two Twin XLs. Room size, frame clearance, and King vs Cal King compared." />
        <link rel="alternate" hrefLang="en" href="https://www.kingsizebeddimensions.com/king-size-bed-dimensions" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kingsizebeddimensions.com/king-size-bed-dimensions" />

        <meta property="og:title" content="King Size Bed Dimensions: 76 × 80 Inches — Full Breakdown" />
        <meta property="og:description" content="Everything about King bed measurements — width, length, room fit, King vs Cal King, and tips for choosing the right mattress." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/king-size-bed-dimensions" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="King Size Bed Dimensions: 76 × 80 Inches" />
        <meta name="twitter:description" content="King beds measure 76 inches wide by 80 inches long. See room requirements, comparisons, and buying tips." />
        <meta name="twitter:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
      </Helmet>
      <PageSeo pageKey="king" />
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
              King Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The King size mattress is the widest standard mattress size, offering maximum sleeping space for couples and families.
            </p>
          </div>

          <TableOfContents items={[
            { id: "quick-answer", label: "Quick Answer & Key Facts" },
            { id: "visual", label: "Bed Size Visual" },
            { id: "specifications", label: "King Size Specifications" },
            { id: "dimensions", label: "Dimensions in All Units" },
            { id: "pros-cons", label: "Pros & Cons" },
            { id: "comparisons", label: "Size Comparisons" },
            { id: "recommendation", label: "Get a Recommendation" },
          ]} />

          {/* AI Overview Section */}
          <div id="quick-answer">
          <AIOverview
            sizeName="King"
            widthInches={76}
            lengthInches={80}
            widthCm={193}
            lengthCm={203}
            surfaceAreaSqIn={6080}
            surfaceAreaSqFt={42.2}
            minRoomSize="12' × 12' (144 sq ft / 13.4 m²)"
            bestFor={["Couples wanting maximum personal space", "Co-sleeping families with children or pets", "Restless sleepers who need room to move", "Split-King adjustable bed configurations", "Master bedrooms 12×12 ft or larger"]}
            description={`The King (also called Eastern King) is the widest standard mattress in the US at 76 inches — giving each partner a full 38 inches of personal space, equivalent to sleeping on their own Twin XL. It equals exactly two Twin XL mattresses side by side (76" × 80"), which is the basis of split-King adjustable bed systems.`}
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
              <p className="text-2xl font-bold text-foreground">76" × 80"</p>
              <p className="text-sm text-muted-foreground">193 × 203 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Couples, families with pets or children</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
              <Home className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Min Room Size</h3>
              <p className="text-2xl font-bold text-foreground">12' × 12'</p>
              <p className="text-sm text-muted-foreground">144 sq ft</p>
            </div>
          </div>

          {/* Detailed Info */}
          <div id="specifications" className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
            {/* Features */}
            <div className="bg-card rounded-xl border border-border p-4 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                King Size Specifications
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

            {/* Dimensions in Different Units */}
            <div id="dimensions" className="bg-card rounded-xl border border-border p-4 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Dimensions in All Units
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Inches</span>
                  <span className="font-semibold text-foreground">76" × 80"</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Feet</span>
                  <span className="font-semibold text-foreground">6.33' × 6.67'</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Centimeters</span>
                  <span className="font-semibold text-foreground">193 × 203 cm</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Meters</span>
                  <span className="font-semibold text-foreground">1.93 × 2.03 m</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-muted-foreground">Surface Area</span>
                  <span className="font-semibold text-foreground">6,080 sq in / 42.2 sq ft</span>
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
              How Does a King Compare to Other Mattress Sizes?
            </h2>
            <div className="prose prose-neutral max-w-none text-foreground leading-relaxed space-y-4">
              <p>
                A King bed at 76" × 80" is the widest standard mattress available. If you're deciding between a{" "}
                <Link to="/king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">King size bed</Link> and a{" "}
                <Link to="/california-king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">California King bed</Link>, 
                the key difference is shape — a Cal King is 4 inches narrower but 4 inches longer, making it the better pick for sleepers over 6 feet tall.
              </p>
              <p>
                Couples who don't need the extra width might also consider a{" "}
                <Link to="/queen-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Queen size mattress</Link> (60" × 80"), 
                which fits rooms as small as 10 × 10 feet and remains America's most popular mattress size. The Queen gives each partner 30 inches of personal space compared to the King's 38 inches.
              </p>
              <p>
                If you're looking at a split King with adjustable bases, each half uses a{" "}
                <Link to="/twin-xl-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin XL mattress</Link> (38" × 80"). 
                Two Twin XLs placed side by side equal exactly one King. For single sleepers in smaller rooms, a{" "}
                <Link to="/full-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Full size bed</Link> (54" × 75") or a{" "}
                <Link to="/twin-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin bed</Link> (38" × 75") may be more practical. 
                You can also <Link to="/compare" className="text-accent underline underline-offset-2 hover:text-accent/80">compare all mattress sizes</Link> side by side or use our{" "}
                <Link to="/calculator" className="text-accent underline underline-offset-2 hover:text-accent/80">room size calculator</Link> to see what fits your bedroom.
                Browse our complete <Link to="/" className="text-accent underline underline-offset-2 hover:text-accent/80">mattress size chart</Link> for a quick overview of every standard bed dimension.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div id="recommendation" className="bg-secondary/30 rounded-2xl p-5 sm:p-8 md:p-12 text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
              Not Sure If King Size Is Right For You?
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

export default KingSizePage;
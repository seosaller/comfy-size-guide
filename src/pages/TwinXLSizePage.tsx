import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import AIOverview from "@/components/AIOverview";
import { getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ruler, Users, Home, Check } from "lucide-react";
import { Helmet } from "react-helmet-async";

const TwinXLSizePage = () => {
  const size = getMattressSizeById("twin-xl")!;
  
  const features = [
    "38 inches wide × 80 inches long",
    "97 cm × 203 cm",
    "3,040 square inches of sleeping space",
    "5 inches longer than standard Twin",
    "Recommended room size: 8' × 10' minimum",
  ];

  const prosAndCons = {
    pros: [
      "Extra length for taller individuals",
      "Standard size for college dorms",
      "Works with adjustable bed frames",
      "Two Twin XL = one King size",
      "More affordable than larger sizes",
    ],
    cons: [
      "Still narrow for most adults",
      "Not suitable for couples",
      "Limited mattress options compared to Queen/King",
      "May be harder to find sheets",
      "Takes more space than standard Twin",
    ],
  };

  const faqs = [
    {
      question: "What are the exact dimensions of a Twin XL bed?",
      answer: "A Twin XL bed measures 38 inches wide by 80 inches long (97 cm × 203 cm). This provides 3,040 square inches of sleeping surface, or approximately 21.1 square feet—5 inches longer than a standard Twin.",
    },
    {
      question: "Why is Twin XL the standard dorm size?",
      answer: "Twin XL became the college dorm standard because the extra 5 inches of length accommodates taller students (most teens are taller than previous generations), while the narrow width allows two beds to fit in compact dorm rooms.",
    },
    {
      question: "Can two Twin XL beds make a King?",
      answer: "Yes! Two Twin XL mattresses (38\" × 80\" each) placed side by side equal exactly one King size mattress (76\" × 80\"). This is why split King adjustable beds use two Twin XL mattresses.",
    },
    {
      question: "Twin vs Twin XL: Which should I choose?",
      answer: "Choose Twin XL if the sleeper is over 5'5\" tall, a teen still growing, or going to college. Choose standard Twin if the bed will be used for young children or you need to save space in a very small room.",
    },
    {
      question: "What size room do I need for a Twin XL bed?",
      answer: "A Twin XL bed requires a minimum room size of 8 feet × 10 feet (80 square feet). The extra 5 inches of length compared to a standard Twin requires slightly more floor space.",
    },
  ];

  const relatedSizes = [
    { name: "Twin", width: 38, length: 75, description: "5 inches shorter" },
    { name: "Full/Double", width: 54, length: 75, description: "wider but shorter" },
    { name: "King", width: 76, length: 80, description: "equals two Twin XLs" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Twin XL Bed Dimensions: 38" × 80" (97 × 203 cm) | 2025 Guide</title>
        <meta name="description" content="A Twin XL bed measures 38 × 80 inches (97 × 203 cm) — 5 inches longer than a standard Twin and the default college dorm size. Learn room requirements and how two Twin XLs equal one King." />
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/twin-xl-size-bed-dimensions" />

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
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Twin XL Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The Twin XL mattress offers extra length for taller sleepers while maintaining the narrow width of a standard Twin.
            </p>
          </div>

          {/* AI Overview Section */}
          <AIOverview
            sizeName="Twin XL"
            widthInches={38}
            lengthInches={80}
            widthCm={97}
            lengthCm={203}
            surfaceAreaSqIn={3040}
            surfaceAreaSqFt={21.1}
            minRoomSize="8' × 10' (80 sq ft)"
            bestFor={["Tall teens", "College students", "Adjustable beds", "Growing teens"]}
            description="The Twin XL is 5 inches longer than a standard Twin, making it the standard for college dorms and ideal for taller single sleepers. Two Twin XLs equal one King."
            faqs={faqs}
            relatedSizes={relatedSizes}
          />

          {/* Bed Visual */}
          <div className="flex justify-center mb-12">
            <div className="bg-card rounded-2xl border border-border p-8 shadow-soft">
              <BedVisual size={size} />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Ruler className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Dimensions</h3>
              <p className="text-2xl font-bold text-foreground">38" × 80"</p>
              <p className="text-sm text-muted-foreground">97 × 203 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Tall teens, college students, adjustable beds</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Home className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Min Room Size</h3>
              <p className="text-2xl font-bold text-foreground">8' × 10'</p>
              <p className="text-sm text-muted-foreground">80 sq ft</p>
            </div>
          </div>

          {/* Detailed Info */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-card rounded-xl border border-border p-8">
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

            <div className="bg-card rounded-xl border border-border p-8">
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
          <div className="grid md:grid-cols-2 gap-8 mb-12">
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
          <div className="bg-card rounded-xl border border-border p-8 mb-12">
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
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-secondary/30 rounded-2xl p-8 md:p-12 text-center">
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
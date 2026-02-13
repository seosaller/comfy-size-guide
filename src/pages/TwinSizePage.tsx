import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import AIOverview from "@/components/AIOverview";
import { getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ruler, Users, Home, Check } from "lucide-react";
import { Helmet } from "react-helmet-async";

const TwinSizePage = () => {
  const size = getMattressSizeById("twin")!;
  
  const features = [
    "38 inches wide × 75 inches long",
    "97 cm × 191 cm",
    "2,850 square inches of sleeping space",
    "Smallest standard mattress size",
    "Recommended room size: 7' × 10' minimum",
  ];

  const prosAndCons = {
    pros: [
      "Most affordable mattress size",
      "Fits easily in small rooms",
      "Perfect for children and teens",
      "Great for bunk beds and daybeds",
      "Easy to move and transport",
    ],
    cons: [
      "Too narrow for most adults",
      "May be too short for taller teens",
      "Not suitable for couples",
      "Limited accessories compared to larger sizes",
      "Child may outgrow it quickly",
    ],
  };

  const faqs = [
    {
      question: "What are the exact dimensions of a Twin size bed?",
      answer: "A Twin size bed measures 38 inches wide by 75 inches long (97 cm × 191 cm). This provides 2,850 square inches of sleeping surface, or approximately 19.8 square feet—the smallest standard mattress size.",
    },
    {
      question: "Is a Twin bed big enough for an adult?",
      answer: "A Twin bed (38\" wide) can work for smaller adults, but most adults find it too narrow for comfortable sleep. Adults over 5'5\" or those who move during sleep typically prefer Twin XL (38\" × 80\") or Full (54\" × 75\") for more room.",
    },
    {
      question: "What's the difference between Twin and Twin XL?",
      answer: "Twin and Twin XL have the same width (38 inches), but Twin XL is 5 inches longer (80\" vs 75\"). Twin XL is better for taller teens and is the standard size for college dorm rooms.",
    },
    {
      question: "What size room do I need for a Twin bed?",
      answer: "A Twin bed requires a minimum room size of 7 feet × 10 feet (70 square feet). This compact size makes Twin beds ideal for small bedrooms, kids' rooms, and shared spaces.",
    },
    {
      question: "Can two Twin beds make a King?",
      answer: "Two standard Twin beds (38\" × 75\" each = 76\" × 75\") are 5 inches shorter than a King (76\" × 80\"). To equal a King, you need two Twin XL mattresses (38\" × 80\" each = 76\" × 80\").",
    },
  ];

  const relatedSizes = [
    { name: "Twin XL", width: 38, length: 80, description: "5 inches longer" },
    { name: "Full/Double", width: 54, length: 75, description: "16 inches wider" },
    { name: "Queen", width: 60, length: 80, description: "most popular for adults" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Twin Bed Dimensions: 38" × 75" (97 × 191 cm) | 2025 Guide</title>
        <meta name="description" content="A Twin bed measures 38 × 75 inches (97 × 191 cm) — the smallest standard mattress. See who it suits, Twin vs Twin XL differences, room requirements, and budget benefits." />
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/twin-size-bed-dimensions" />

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
              Twin Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The Twin size mattress is the smallest standard mattress, perfect for children, teens, and compact spaces.
            </p>
          </div>

          {/* AI Overview Section */}
          <AIOverview
            sizeName="Twin"
            widthInches={38}
            lengthInches={75}
            widthCm={97}
            lengthCm={191}
            surfaceAreaSqIn={2850}
            surfaceAreaSqFt={19.8}
            minRoomSize="7' × 10' (70 sq ft)"
            bestFor={["Children", "Teens", "Bunk beds", "Daybeds", "Small rooms"]}
            description="The Twin is the smallest standard mattress size, perfect for children, teens, and compact spaces like bunk beds and daybeds."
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
              <p className="text-2xl font-bold text-foreground">38" × 75"</p>
              <p className="text-sm text-muted-foreground">97 × 191 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Children, teens, single sleepers</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Home className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Min Room Size</h3>
              <p className="text-2xl font-bold text-foreground">7' × 10'</p>
              <p className="text-sm text-muted-foreground">70 sq ft</p>
            </div>
          </div>

          {/* Detailed Info */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-card rounded-xl border border-border p-8">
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

            <div className="bg-card rounded-xl border border-border p-8">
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
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-secondary/30 rounded-2xl p-8 md:p-12 text-center">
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
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import AIOverview from "@/components/AIOverview";
import { getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ruler, Users, Home, Check } from "lucide-react";
import { Helmet } from "react-helmet-async";

const FullSizePage = () => {
  const size = getMattressSizeById("full")!;
  
  const features = [
    "54 inches wide × 75 inches long",
    "137 cm × 191 cm",
    "4,050 square inches of sleeping space",
    "Also known as 'Double' size",
    "16 inches wider than a Twin",
    "Recommended room size: 10' × 10' minimum",
  ];

  const prosAndCons = {
    pros: [
      "Great for single adults who want extra space",
      "Fits well in smaller bedrooms",
      "More affordable than Queen or King",
      "Perfect for teens upgrading from Twin",
      "Good choice for guest rooms",
      "Easier to move than larger sizes",
    ],
    cons: [
      "Too small for most couples",
      "Only 27 inches per person if sharing",
      "Shorter length (75\") may not suit tall people",
      "Less common than Queen - fewer bedding options",
    ],
  };

  const faqs = [
    {
      question: "What are the exact dimensions of a Full size bed?",
      answer: "A Full size bed (also called Double) measures 54 inches wide by 75 inches long (137 cm × 191 cm). This provides 4,050 square inches of sleeping surface, or approximately 28.1 square feet.",
    },
    {
      question: "Is Full the same as Double?",
      answer: "Yes, Full and Double refer to the same mattress size (54\" × 75\"). 'Double' is the older, traditional term from when it was the standard bed for couples. 'Full' is the modern industry term.",
    },
    {
      question: "Is a Full bed big enough for two adults?",
      answer: "A Full provides only 27 inches of width per person, which is less than a standard Twin (38 inches). Most couples find Full beds too cramped for comfortable sleep. A Queen (30 inches per person) or King (38 inches per person) is recommended for couples.",
    },
    {
      question: "What size room do I need for a Full bed?",
      answer: "A Full bed requires a minimum room size of 10 feet × 10 feet (100 square feet). However, it can fit comfortably in rooms as small as 9 × 10 feet if you need minimal furniture around the bed.",
    },
    {
      question: "Full vs Queen: Which should I choose?",
      answer: "Choose Full if you're a single adult in a smaller bedroom and want to save money. Choose Queen if you share the bed, are taller than 6', or want more sleeping space. The Queen is 6\" wider and 5\" longer.",
    },
  ];

  const relatedSizes = [
    { name: "Queen", width: 60, length: 80, description: "6 inches wider, 5 inches longer" },
    { name: "Twin XL", width: 38, length: 80, description: "narrower but same length as Queen" },
    { name: "Twin", width: 38, length: 75, description: "same length, much narrower" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Full/Double Bed Dimensions: 54" × 75" (137 × 191 cm) | 2025 Guide</title>
        <meta name="description" content="A Full (Double) bed measures 54 × 75 inches (137 × 191 cm). Discover who a Full mattress suits best, Full vs Queen comparison, room requirements, and buying tips." />
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/full-size-bed-dimensions" />

        <meta property="og:title" content="Full/Double Bed Dimensions: 54 × 75 Inches — Complete Breakdown" />
        <meta property="og:description" content="Full beds (also called Double) measure 54×75 inches. Great for single adults in compact rooms." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/full-size-bed-dimensions" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Full/Double Bed Dimensions: 54 × 75 Inches" />
        <meta name="twitter:description" content="Full beds measure 54×75 inches. Ideal for single adults and guest rooms." />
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
              Full Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The Full size (also called Double) mattress is ideal for single sleepers who want more room to stretch, or for smaller bedrooms.
            </p>
          </div>

          {/* AI Overview Section */}
          <AIOverview
            sizeName="Full/Double"
            widthInches={54}
            lengthInches={75}
            widthCm={137}
            lengthCm={191}
            surfaceAreaSqIn={4050}
            surfaceAreaSqFt={28.1}
            minRoomSize="10' × 10' (100 sq ft)"
            bestFor={["Single adults", "Teens upgrading from Twin", "Guest rooms", "Smaller bedrooms"]}
            description="The Full (also called Double) is ideal for single sleepers who want more room than a Twin, or for smaller bedrooms where a Queen won't fit."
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
              <p className="text-2xl font-bold text-foreground">54" × 75"</p>
              <p className="text-sm text-muted-foreground">137 × 191 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Single adults, teens, guest rooms</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Home className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Min Room Size</h3>
              <p className="text-2xl font-bold text-foreground">10' × 10'</p>
              <p className="text-sm text-muted-foreground">100 sq ft</p>
            </div>
          </div>

          {/* Full vs Double Callout */}
          <div className="bg-accent/5 rounded-xl border border-accent/20 p-6 mb-12 text-center">
            <h3 className="font-serif text-xl font-bold text-foreground mb-2">
              Full = Double
            </h3>
            <p className="text-muted-foreground">
              "Full" and "Double" refer to the same mattress size (54" × 75"). The term "Double" is more traditional, while "Full" is more commonly used today.
            </p>
          </div>

          {/* Detailed Info */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-card rounded-xl border border-border p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Full Size Specifications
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
                  <span className="font-semibold text-foreground">54" × 75"</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Feet</span>
                  <span className="font-semibold text-foreground">4.5' × 6.25'</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Centimeters</span>
                  <span className="font-semibold text-foreground">137 × 191 cm</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Meters</span>
                  <span className="font-semibold text-foreground">1.37 × 1.91 m</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-muted-foreground">Surface Area</span>
                  <span className="font-semibold text-foreground">4,050 sq in / 28.1 sq ft</span>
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
              Full/Double vs Other Mattress Sizes
            </h2>
            <div className="prose prose-neutral max-w-none text-foreground leading-relaxed space-y-4">
              <p>
                The <Link to="/full-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Full size bed</Link> at 54" × 75" 
                is a solid middle ground for single adults who find a Twin too narrow but don't need a Queen. If you're sharing the bed or taller than 5'10", 
                stepping up to a <Link to="/queen-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Queen mattress</Link> (60" × 80") 
                adds 6 inches of width and 5 inches of length — a meaningful upgrade for comfort.
              </p>
              <p>
                For maximum couple space, a <Link to="/king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">King bed</Link> (76" × 80") 
                or <Link to="/california-king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">California King</Link> (72" × 84") 
                delivers nearly double the personal width. On the other hand, if you're furnishing a child's room, a{" "}
                <Link to="/twin-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin bed</Link> (38" × 75") 
                or <Link to="/twin-xl-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin XL</Link> (38" × 80") saves space and money.
              </p>
              <p>
                Not sure which size fits your room? Try our <Link to="/calculator" className="text-accent underline underline-offset-2 hover:text-accent/80">room size calculator</Link> or{" "}
                <Link to="/compare" className="text-accent underline underline-offset-2 hover:text-accent/80">compare all bed sizes</Link> to find the best match.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-secondary/30 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
              Is Full Size Right For You?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Full size is great for single sleepers, but a Queen might be worth the upgrade. Take our quiz to find out.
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

export default FullSizePage;
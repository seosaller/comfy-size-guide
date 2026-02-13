import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import AIOverview from "@/components/AIOverview";
import { getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ruler, Users, Home, Check, Star } from "lucide-react";
import { Helmet } from "react-helmet-async";

const QueenSizePage = () => {
  const size = getMattressSizeById("queen")!;
  
  const features = [
    "60 inches wide × 80 inches long",
    "152 cm × 203 cm",
    "4,800 square inches of sleeping space",
    "Most popular mattress size in the US",
    "Recommended room size: 10' × 10' minimum",
  ];

  const prosAndCons = {
    pros: [
      "Most popular size - fits most bedrooms",
      "Perfect balance of space and room fit",
      "30 inches per person for couples",
      "Wide variety of bedding options",
      "More affordable than King sizes",
      "Easier to move than larger sizes",
    ],
    cons: [
      "May feel cramped for couples who want more space",
      "Not ideal for co-sleeping with children",
      "Less personal space than King (30\" vs 38\")",
      "May be too large for small bedrooms",
    ],
  };

  const faqs = [
    {
      question: "What are the exact dimensions of a Queen size bed?",
      answer: "A Queen size bed measures 60 inches wide by 80 inches long (152 cm × 203 cm). This provides 4,800 square inches of sleeping surface, or approximately 33.3 square feet.",
    },
    {
      question: "Why is Queen the most popular mattress size?",
      answer: "Queen mattresses account for about 47% of all mattress sales in the US. They offer the perfect balance between sleeping space and room compatibility, fitting comfortably in most standard bedrooms (10×10 ft minimum) while providing adequate space for couples.",
    },
    {
      question: "Is a Queen bed big enough for two people?",
      answer: "A Queen provides 30 inches of width per person for couples, which is comfortable for most. However, if either partner is larger, moves a lot during sleep, or if you co-sleep with pets or children, a King (38 inches per person) may be more comfortable.",
    },
    {
      question: "What size room do I need for a Queen bed?",
      answer: "A Queen bed requires a minimum room size of 10 feet × 10 feet (100 square feet). This allows 2-3 feet of clearance on each side for walking and nightstands.",
    },
    {
      question: "Queen vs Full: What's the difference?",
      answer: "A Queen (60\" × 80\") is 6 inches wider and 5 inches longer than a Full/Double (54\" × 75\"). This extra space makes a significant difference for couples and taller individuals.",
    },
  ];

  const relatedSizes = [
    { name: "King", width: 76, length: 80, description: "maximum space for couples" },
    { name: "Full/Double", width: 54, length: 75, description: "smaller, for single adults" },
    { name: "California King", width: 72, length: 84, description: "longer for tall sleepers" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Queen Size Bed Dimensions: 60" × 80" (152 × 203 cm) | 2025 Guide</title>
        <meta name="description" content="A Queen bed measures 60 × 80 inches (152 × 203 cm) and accounts for 47% of US mattress sales. Learn room requirements, Queen vs King comparison, and whether it fits your bedroom." />
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/queen-size-bed-dimensions" />

        <meta property="og:title" content="Queen Size Bed Dimensions: 60 × 80 Inches — America's #1 Mattress" />
        <meta property="og:description" content="Queen beds measure 60 × 80 inches, fitting rooms 10×10 ft and up. See comparisons, room fit tips, and pros & cons." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/queen-size-bed-dimensions" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Queen Size Bed Dimensions: 60 × 80 Inches" />
        <meta name="twitter:description" content="Queen is the most popular US mattress at 60×80 inches. Fits 10×10 ft rooms." />
        <meta name="twitter:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
      </Helmet>
      <Header />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="w-5 h-5 text-accent fill-accent" />
              <span className="text-sm font-medium text-accent">Most Popular Size</span>
              <Star className="w-5 h-5 text-accent fill-accent" />
            </div>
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
              Queen Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The Queen size mattress is America's most popular choice, offering the perfect balance of sleeping space and room compatibility.
            </p>
          </div>

          {/* AI Overview Section */}
          <AIOverview
            sizeName="Queen"
            widthInches={60}
            lengthInches={80}
            widthCm={152}
            lengthCm={203}
            surfaceAreaSqIn={4800}
            surfaceAreaSqFt={33.3}
            minRoomSize="10' × 10' (100 sq ft)"
            bestFor={["Couples", "Single adults who want space", "Guest rooms", "Standard bedrooms"]}
            description="The Queen is America's most popular mattress size, accounting for 47% of all sales. It offers the perfect balance of sleeping space and room compatibility."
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
              <p className="text-2xl font-bold text-foreground">60" × 80"</p>
              <p className="text-sm text-muted-foreground">152 × 203 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Couples, single adults who want space</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Home className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Min Room Size</h3>
              <p className="text-2xl font-bold text-foreground">10' × 10'</p>
              <p className="text-sm text-muted-foreground">100 sq ft</p>
            </div>
          </div>

          {/* Why Queen is Popular */}
          <div className="bg-accent/5 rounded-xl border border-accent/20 p-8 mb-12">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4 text-center">
              Why Queen Size Is #1
            </h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-6">
              About 47% of all mattress purchases in the US are Queen size. Here's why it's the go-to choice:
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">47%</div>
                <p className="text-sm text-muted-foreground">of all mattress sales</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">10×10</div>
                <p className="text-sm text-muted-foreground">fits standard rooms</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">60"</div>
                <p className="text-sm text-muted-foreground">wide - perfect for couples</p>
              </div>
            </div>
          </div>

          {/* Detailed Info */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-card rounded-xl border border-border p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Queen Size Specifications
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
                  <span className="font-semibold text-foreground">60" × 80"</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Feet</span>
                  <span className="font-semibold text-foreground">5' × 6.67'</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Centimeters</span>
                  <span className="font-semibold text-foreground">152 × 203 cm</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Meters</span>
                  <span className="font-semibold text-foreground">1.52 × 2.03 m</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-muted-foreground">Surface Area</span>
                  <span className="font-semibold text-foreground">4,800 sq in / 33.3 sq ft</span>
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
              Queen vs Other Mattress Sizes
            </h2>
            <div className="prose prose-neutral max-w-none text-foreground leading-relaxed space-y-4">
              <p>
                The <Link to="/queen-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Queen mattress</Link> at 60" × 80" 
                is the sweet spot for most bedrooms. But if you and your partner want more personal space, upgrading to a{" "}
                <Link to="/king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">King size bed</Link> (76" × 80") 
                gives each sleeper 38 inches instead of 30 — a noticeable difference for restless sleepers.
              </p>
              <p>
                Taller couples may prefer the{" "}
                <Link to="/california-king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">California King</Link> (72" × 84"), 
                which trades 4 inches of width for 4 extra inches of length. If budget or room size is a concern, a{" "}
                <Link to="/full-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Full size bed</Link> (54" × 75") 
                works for single adults, though it's 6 inches narrower and 5 inches shorter than a Queen.
              </p>
              <p>
                For children or teens, a <Link to="/twin-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin bed</Link> (38" × 75") 
                or <Link to="/twin-xl-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin XL</Link> (38" × 80") is the most space-efficient option. 
                Use our <Link to="/compare" className="text-accent underline underline-offset-2 hover:text-accent/80">mattress size comparison chart</Link> or{" "}
                <Link to="/calculator" className="text-accent underline underline-offset-2 hover:text-accent/80">room calculator</Link> to visualize each size in your bedroom.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-secondary/30 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
              Is Queen Size Right For You?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              While Queen is the most popular, it might not be perfect for everyone. Take our quiz to find out.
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

export default QueenSizePage;
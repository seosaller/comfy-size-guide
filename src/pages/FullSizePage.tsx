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

const FullSizePage = () => {
  const size = getMattressSizeById("full")!;
  
  const features = [
    "54 inches wide × 75 inches long (137 cm × 191 cm)",
    "Equivalent to 4,050 square inches or ~26,129 sq cm of sleeping surface",
    "Also known as a 'Double' mattress — both names refer to the same size",
    "16 inches wider than a Twin (54\" vs 38\") — significant width upgrade",
    "5 inches shorter than a Queen (75\" vs 80\") — may limit taller sleepers",
    "Recommended minimum room size: 10' × 10' (100 sq ft or 9.3 m²)",
  ];

  const prosAndCons = {
    pros: [
      "Excellent choice for single adults who find a Twin too narrow — 54 inches provides generous personal space",
      "Fits comfortably in bedrooms as small as 9 × 10 feet, making it ideal for apartments and smaller homes",
      "Significantly more affordable than Queen or King sizes for mattress, frame, sheets, and accessories",
      "Perfect transitional size for teenagers upgrading from a childhood Twin bed",
      "Versatile guest room option — accommodates a single adult comfortably or a couple for occasional use",
      "Lighter and easier to maneuver through doorways and hallways compared to Queen or King mattresses",
    ],
    cons: [
      "Too narrow for regular couple sleeping — only 27 inches per person (less than a single Twin's 38 inches)",
      "At 75 inches long, it's 5 inches shorter than Queen/King — adults over 5'10\" may feel cramped",
      "Less popular than Queen, resulting in fewer bedding designs and accessory options at retail",
      "The 'Double' name is misleading — it was historically marketed for couples but doesn't provide adequate shared space by modern standards",
    ],
  };

  const faqs = [
    {
      question: "What are the exact dimensions of a Full size bed?",
      answer: "A Full size bed measures exactly 54 inches wide by 75 inches long, which equals 137 cm × 191 cm in metric. It provides 4,050 square inches (approximately 28.1 square feet or 2.6 square meters) of total sleeping surface. It's also commonly called a 'Double' mattress — both terms refer to the identical size.",
    },
    {
      question: "Is a Full bed the same thing as a Double bed?",
      answer: "Yes — Full and Double are two names for the exact same 54\" × 75\" mattress size. 'Double' is the older, traditional term dating back to when this was the standard mattress size for couples. The mattress industry rebranded it as 'Full' because the 54-inch width proved too narrow for comfortable couple sleeping by modern standards.",
    },
    {
      question: "Can two adults sleep on a Full/Double bed comfortably?",
      answer: "Generally no — a Full bed provides only 27 inches of personal width per partner, which is actually narrower than a single Twin bed (38 inches). Most sleep experts recommend at least 30 inches per person (a Queen) for couples. A Full works for occasional couple use (guest room) but not as a primary shared bed for two adults long-term.",
    },
    {
      question: "What size room do I need for a Full size bed?",
      answer: "A Full bed requires a minimum room size of 10 feet × 10 feet (100 square feet). However, it can fit in rooms as compact as 9 × 10 feet (90 sq ft) if you minimize surrounding furniture. Maintain at least 24 inches of clearance on accessible sides for comfortable movement and bed-making.",
    },
    {
      question: "Full vs Queen: Which size should I choose?",
      answer: "Choose Full if you're a single sleeper in a smaller bedroom, on a tighter budget, or under 5'10\" tall. Choose Queen if you share the bed with a partner, are taller than 5'10\", or want future flexibility. The Queen is 6 inches wider (60\" vs 54\") and 5 inches longer (80\" vs 75\") — a meaningful comfort upgrade for modest additional cost.",
    },
    {
      question: "Is a Full bed big enough for a teenager?",
      answer: "A Full bed is an excellent choice for most teenagers. At 54 inches wide, it provides 16 inches more width than a Twin, giving teens room to spread out. However, if your teen is already over 5'10\" or still growing rapidly, consider a Twin XL (38\" × 80\") or Queen (60\" × 80\") for the extra 5 inches of length.",
    },
    {
      question: "What bed frame do I need for a Full/Double mattress?",
      answer: "A Full/Double mattress requires a bed frame designed for 54\" × 75\" dimensions. Full and Double frames are interchangeable since they're the same size. Most platform beds, metal frames, and slatted bases come in Full size. Do not use a Queen frame (60\" × 80\") — the mattress will slide and leave gaps.",
    },
  ];

  const relatedSizes = [
    { name: "Queen", width: 60, length: 80, description: "6 inches wider, 5 inches longer" },
    { name: "Twin XL", width: 38, length: 80, description: "narrower but 5 inches longer" },
    { name: "Twin", width: 38, length: 75, description: "same length, 16 inches narrower" },
    { name: "King", width: 76, length: 80, description: "22 inches wider, 5 inches longer" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Full/Double Bed Dimensions — 54×75 Inches Explained (2026 Guide)</title>
        <meta name="description" content="A Full (Double) mattress is 54 inches wide and 75 inches long (137×191 cm). Solid pick for solo sleepers who want extra room. Full vs Queen comparison, minimum room size, and sheet fit covered." />
        <link rel="alternate" hrefLang="en" href="https://www.kingsizebeddimensions.com/full-size-bed-dimensions" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kingsizebeddimensions.com/full-size-bed-dimensions" />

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
      <PageSeo pageKey="full" />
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
              Full Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The Full size (also called Double) mattress is ideal for single sleepers who want more room to stretch, or for smaller bedrooms.
            </p>
          </div>

          <TableOfContents items={[
            { id: "quick-answer", label: "Quick Answer & Key Facts" },
            { id: "visual", label: "Bed Size Visual" },
            { id: "specifications", label: "Full/Double Specifications" },
            { id: "dimensions", label: "Dimensions in All Units" },
            { id: "pros-cons", label: "Pros & Cons" },
            { id: "comparisons", label: "Size Comparisons" },
            { id: "recommendation", label: "Get a Recommendation" },
          ]} />

          {/* AI Overview Section */}
          <div id="quick-answer">
          <AIOverview
            sizeName="Full/Double"
            widthInches={54}
            lengthInches={75}
            widthCm={137}
            lengthCm={191}
            surfaceAreaSqIn={4050}
            surfaceAreaSqFt={28.1}
            minRoomSize="10' × 10' (100 sq ft / 9.3 m²)"
            bestFor={["Single adults wanting more room than a Twin", "Teenagers upgrading from a childhood Twin bed", "Guest rooms for occasional single or couple use", "Compact bedrooms and studio apartments", "Budget-conscious shoppers seeking width without Queen cost"]}
            description={`The Full (also called Double) mattress is 16 inches wider than a Twin at 54 inches, making it the go-to upgrade for single adults who want more sleeping room. At 75 inches long, it's 5 inches shorter than a Queen — a key distinction for taller sleepers. The "Double" name dates back to when this was the standard couples' mattress, though modern standards recommend at least a Queen for two adults.`}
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
              <p className="text-2xl font-bold text-foreground">54" × 75"</p>
              <p className="text-sm text-muted-foreground">137 × 191 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Single adults, teens, guest rooms</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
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
          <div id="specifications" className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="bg-card rounded-xl border border-border p-4 sm:p-8">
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

            <div id="dimensions" className="bg-card rounded-xl border border-border p-4 sm:p-8">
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
                Our <Link to="/" className="text-accent underline underline-offset-2 hover:text-accent/80">mattress dimensions guide</Link> has every standard size in one place for easy reference.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div id="recommendation" className="bg-secondary/30 rounded-2xl p-5 sm:p-8 md:p-12 text-center">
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
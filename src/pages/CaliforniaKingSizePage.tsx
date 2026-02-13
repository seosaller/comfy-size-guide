import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import AIOverview from "@/components/AIOverview";
import { getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ruler, Users, Home, Check } from "lucide-react";
import { Helmet } from "react-helmet-async";

const CaliforniaKingSizePage = () => {
  const size = getMattressSizeById("california-king")!;
  
  const features = [
    "72 inches wide × 84 inches long",
    "183 cm × 213 cm",
    "6,048 square inches of sleeping space",
    "4 inches longer than a standard King",
    "4 inches narrower than a standard King",
    "Recommended room size: 12' × 12' minimum",
  ];

  const prosAndCons = {
    pros: [
      "Best choice for tall individuals (6'+ or taller)",
      "Extra 4 inches of length compared to King",
      "Fits better in long, narrow bedrooms",
      "Luxurious sleeping experience",
      "Great for couples where one partner is tall",
    ],
    cons: [
      "Less common - bedding can be harder to find",
      "Slightly less width than standard King",
      "Requires large bedroom",
      "More expensive accessories",
      "Harder to move due to length",
    ],
  };

  const faqs = [
    {
      question: "What are the exact dimensions of a California King bed?",
      answer: "A California King bed measures 72 inches wide by 84 inches long (183 cm × 213 cm). This provides 6,048 square inches of sleeping surface, making it 4 inches longer but 4 inches narrower than a standard King.",
    },
    {
      question: "Is a California King bigger than a King?",
      answer: "No, a California King has slightly less surface area (6,048 sq in) than a standard King (6,080 sq in). However, it's 4 inches longer, making it better for tall people. The King is 4 inches wider, better for couples wanting maximum side-by-side space.",
    },
    {
      question: "Why is it called California King?",
      answer: "The California King originated in Los Angeles in the 1960s, designed for the large master bedrooms common in California homes. It was created to accommodate taller residents and the trend toward larger, more luxurious bedrooms.",
    },
    {
      question: "What size room do I need for a California King?",
      answer: "A California King requires a minimum room size of 12 feet × 12 feet (144 square feet). Due to its length, it works particularly well in long, narrow rooms where a standard King might feel cramped.",
    },
    {
      question: "Is California King bedding hard to find?",
      answer: "California King bedding is less common than standard King bedding but still widely available. Most major retailers and online stores carry Cal King sheets, comforters, and mattress protectors. Expect slightly higher prices and fewer design options compared to standard King.",
    },
  ];

  const relatedSizes = [
    { name: "Standard King", width: 76, length: 80, description: "wider, shorter" },
    { name: "Queen", width: 60, length: 80, description: "most popular size" },
    { name: "Wyoming King", width: 84, length: 84, description: "square, extra large" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>California King Bed Dimensions: 72" × 84" (183 × 213 cm) | 2025 Guide</title>
        <meta name="description" content="A California King measures 72 × 84 inches (183 × 213 cm) — the longest standard mattress. Compare Cal King vs King, see room requirements, and decide if extra length is right for you." />
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/california-king-size-bed-dimensions" />

        <meta property="og:title" content="California King Bed Dimensions: 72 × 84 Inches — Longest Standard Mattress" />
        <meta property="og:description" content="Cal King beds are 72×84 inches — 4 inches longer than a King. Ideal for sleepers over 6 feet tall." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/california-king-size-bed-dimensions" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="California King Bed Dimensions: 72 × 84 Inches" />
        <meta name="twitter:description" content="Cal King beds are 4 inches longer than standard King. See dimensions, room fit, and comparisons." />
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
              California King Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The California King is the longest standard mattress size, designed for taller sleepers who need extra legroom.
            </p>
          </div>

          {/* AI Overview Section */}
          <AIOverview
            sizeName="California King"
            widthInches={72}
            lengthInches={84}
            widthCm={183}
            lengthCm={213}
            surfaceAreaSqIn={6048}
            surfaceAreaSqFt={42}
            minRoomSize="12' × 12' (144 sq ft)"
            bestFor={["Tall individuals (6'+)", "Couples with one tall partner", "Long narrow bedrooms"]}
            description="The California King is the longest standard mattress size, designed for taller sleepers who need extra legroom. It's 4 inches longer but 4 inches narrower than a standard King."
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
              <p className="text-2xl font-bold text-foreground">72" × 84"</p>
              <p className="text-sm text-muted-foreground">183 × 213 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Tall individuals, couples with one tall partner</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Home className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Min Room Size</h3>
              <p className="text-2xl font-bold text-foreground">12' × 12'</p>
              <p className="text-sm text-muted-foreground">144 sq ft</p>
            </div>
          </div>

          {/* Detailed Info */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-card rounded-xl border border-border p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                California King Specifications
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
                  <span className="font-semibold text-foreground">72" × 84"</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Feet</span>
                  <span className="font-semibold text-foreground">6' × 7'</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Centimeters</span>
                  <span className="font-semibold text-foreground">183 × 213 cm</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Meters</span>
                  <span className="font-semibold text-foreground">1.83 × 2.13 m</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-muted-foreground">Surface Area</span>
                  <span className="font-semibold text-foreground">6,048 sq in / 42 sq ft</span>
                </div>
              </div>
            </div>
          </div>

          {/* King vs Cal King Comparison */}
          <div className="bg-accent/5 rounded-xl border border-accent/20 p-8 mb-12">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6 text-center">
              California King vs Standard King
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-3 text-left text-muted-foreground font-medium">Attribute</th>
                    <th className="py-3 text-center text-foreground font-semibold">California King</th>
                    <th className="py-3 text-center text-foreground font-semibold">Standard King</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="py-3 text-muted-foreground">Width</td>
                    <td className="py-3 text-center text-foreground">72" (183 cm)</td>
                    <td className="py-3 text-center text-foreground">76" (193 cm)</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-3 text-muted-foreground">Length</td>
                    <td className="py-3 text-center text-foreground font-semibold text-accent">84" (213 cm)</td>
                    <td className="py-3 text-center text-foreground">80" (203 cm)</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-3 text-muted-foreground">Surface Area</td>
                    <td className="py-3 text-center text-foreground">6,048 sq in</td>
                    <td className="py-3 text-center text-foreground">6,080 sq in</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-muted-foreground">Best For</td>
                    <td className="py-3 text-center text-foreground">Tall sleepers</td>
                    <td className="py-3 text-center text-foreground">Maximum width</td>
                  </tr>
                </tbody>
              </table>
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
              California King vs Other Bed Sizes
            </h2>
            <div className="prose prose-neutral max-w-none text-foreground leading-relaxed space-y-4">
              <p>
                The <Link to="/california-king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">California King</Link> at 72" × 84" 
                is designed for tall sleepers who need every extra inch of legroom. Compared to a standard{" "}
                <Link to="/king-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">King bed</Link> (76" × 80"), 
                the Cal King trades 4 inches of width for 4 inches of additional length — a worthwhile trade-off if you're over 6 feet tall.
              </p>
              <p>
                If your bedroom can't accommodate a Cal King, a{" "}
                <Link to="/queen-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Queen size mattress</Link> (60" × 80") 
                is the most versatile alternative, fitting rooms as small as 10 × 10 feet. For a single tall teenager, a{" "}
                <Link to="/twin-xl-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin XL bed</Link> (38" × 80") 
                provides the same 80-inch length in a much narrower footprint.
              </p>
              <p>
                Budget-conscious shoppers might consider a <Link to="/full-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Full bed</Link> (54" × 75") 
                or <Link to="/twin-size-bed-dimensions" className="text-accent underline underline-offset-2 hover:text-accent/80">Twin mattress</Link> (38" × 75") for smaller rooms. 
                See how all sizes stack up in our <Link to="/compare" className="text-accent underline underline-offset-2 hover:text-accent/80">side-by-side comparison</Link> or try the{" "}
                <Link to="/calculator" className="text-accent underline underline-offset-2 hover:text-accent/80">bedroom calculator</Link> to check your room's fit.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-secondary/30 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
              Is California King Right For You?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Take our quiz to find out if the extra length is what you need, or if another size might be better.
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

export default CaliforniaKingSizePage;
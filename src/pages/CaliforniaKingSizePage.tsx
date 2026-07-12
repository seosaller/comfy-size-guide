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

const CaliforniaKingSizePage = () => {
  const size = getMattressSizeById("california-king")!;
  
  const features = [
    "72 inches wide × 84 inches long (183 cm × 213 cm)",
    "Equivalent to 6,048 square inches or ~39,000 sq cm of sleeping surface",
    "4 inches longer than a standard King (84\" vs 80\")",
    "4 inches narrower than a standard King (72\" vs 76\")",
    "Nearly identical surface area to standard King (6,048 vs 6,080 sq in)",
    "Recommended minimum room size: 12' × 12' (144 sq ft or 13.4 m²)",
  ];

  const prosAndCons = {
    pros: [
      "The longest standard mattress available — ideal for sleepers over 6'2\" or taller",
      "Perfect for couples where one (or both) partners are tall — provides 4 extra inches of legroom",
      "Exceptional design for long, narrow master bedrooms that standard King dimensions waste floor space in",
      "Maintains the luxurious feel of a King while accommodating taller frames",
      "Works seamlessly with adjustable bed bases and luxury bedding ecosystems",
    ],
    cons: [
      "Only 4 inches narrower than a standard King (72\" vs 76\") — may feel cramped for couples wanting maximum side-by-side space",
      "Significantly less available than standard King bedding, sheets, and accessory options",
      "Requires a spacious bedroom at least 12 × 12 feet; impractical for smaller homes",
      "Higher cost for mattress, frame, bedding, and replacement parts compared to King or Queen sizes",
      "More difficult to move and maneuver through doorways and hallways due to 84-inch length",
      "Limited mattress selection compared to King — fewer brands offer California King models",
    ],
  };

  const faqs = [
    {
      question: "What are the exact dimensions of a California King mattress?",
      answer: "A California King measures exactly 72 inches wide by 84 inches long, which equals approximately 183 cm × 213 cm in metric units. It provides 6,048 square inches of sleeping surface — roughly 42 square feet or 3.9 square meters. This makes it only 32 square inches smaller than a standard King but 4 inches longer.",
    },
    {
      question: "Is a California King bigger than a standard King bed?",
      answer: "Not quite. The California King has 6,048 square inches of surface area versus 6,080 for a standard King — a difference of just 32 square inches. However, the Cal King is 4 inches longer (84\" vs 80\") while 4 inches narrower (72\" vs 76\"). Choose Cal King if you need length; choose standard King if you prioritize width for two sleepers.",
    },
    {
      question: "Why is it called a California King instead of a Western King?",
      answer: "The California King originated in Los Angeles during the 1960s and was initially marketed as a 'Western King.' Manufacturers in California designed it specifically to accommodate taller residents and suit the sprawling master bedrooms popular in upscale California homes. The regional name stuck and became the standard terminology.",
    },
    {
      question: "What's the difference between California King and standard King dimensions?",
      answer: "Standard King: 76\" W × 80\" L. California King: 72\" W × 84\" L. The trade-off is simple — the Cal King gives up 4 inches of side-by-side width to gain 4 inches of headroom-to-footroom length. For a tall person sleeping alone or with a partner, the extra length is often more valuable than the lost width.",
    },
    {
      question: "What size room do I need for a California King bed?",
      answer: "A California King requires a minimum room size of 12 feet × 12 feet (144 square feet or about 13.4 square meters). For comfort, aim for at least 24 inches of walking space on accessible sides. A 12 × 14-foot room is ideal if you want to fit a nightstand, dresser, and adequate circulation paths without feeling cramped.",
    },
    {
      question: "Is California King bedding hard to find and expensive?",
      answer: "California King sheets and bedding are less widely available than standard King options, but still offered by most major retailers including Bed Bath & Beyond, Pottery Barn, Amazon, and specialty bedding brands. Expect 10-25% higher prices due to lower volume production. Design selections are more limited than King, so shop early if you have specific preferences.",
    },
    {
      question: "Can you use standard King sheets on a California King mattress?",
      answer: "No — standard King sheets (76\" × 80\") will not fit a California King (72\" × 84\") properly. The 80-inch length is 4 inches too short for the 84-inch mattress, so fitted sheets will come loose at the foot. Always purchase California King-specific sheets and bedding to ensure proper fit and tightness.",
    },
    {
      question: "What bed frame does a California King require?",
      answer: "A California King mattress requires a bed frame, platform, or adjustable base built specifically for its 72\" × 84\" dimensions. Standard King frames (76\" × 80\") are too short and won't support the mattress properly. Look for frames labeled 'California King' or 'Cal King' to ensure compatibility and proper weight distribution.",
    },
  ];

  const relatedSizes = [
    { name: "Standard King", width: 76, length: 80, description: "4 inches wider, 4 inches shorter" },
    { name: "Queen", width: 60, length: 80, description: "most popular for couples" },
    { name: "Twin XL", width: 38, length: 80, description: "same length, single sleeper" },
    { name: "Wyoming King", width: 84, length: 84, description: "wider and same length" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>California King Bed Size — 72×84 Inches, the Longest Mattress (2026)</title>
        <meta name="description" content="Cal King measures 72×84 inches (183×213 cm) — 4 inches longer than a standard King but 4 inches narrower. Ideal for sleepers over 6'2. Room fit, sheet sizes, and Cal King vs King breakdown." />
        <link rel="alternate" hrefLang="en" href="https://www.kingsizebeddimensions.com/california-king-size-bed-dimensions" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kingsizebeddimensions.com/california-king-size-bed-dimensions" />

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
      <PageSeo pageKey="california-king" />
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
              California King Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The California King is the longest standard mattress size, designed for taller sleepers who need extra legroom.
            </p>
          </div>

          <TableOfContents items={[
            { id: "quick-answer", label: "Quick Answer & Key Facts" },
            { id: "visual", label: "Bed Size Visual" },
            { id: "specifications", label: "California King Specifications" },
            { id: "dimensions", label: "Dimensions in All Units" },
            { id: "pros-cons", label: "Pros & Cons" },
            { id: "comparisons", label: "Size Comparisons" },
            { id: "recommendation", label: "Get a Recommendation" },
          ]} />

          {/* AI Overview Section */}
          <div id="quick-answer">
          <AIOverview
            sizeName="California King"
            widthInches={72}
            lengthInches={84}
            widthCm={183}
            lengthCm={213}
            surfaceAreaSqIn={6048}
            surfaceAreaSqFt={42}
            minRoomSize="12' × 12' (144 sq ft / 13.4 m²)"
            bestFor={["Tall sleepers (6'2\"+ or taller)", "Couples where one partner is tall", "Long narrow master bedrooms", "Luxury adjustable bed systems", "Individuals prioritizing length over width"]}
            description={`The California King is the longest standard mattress available at 84 inches — 4 inches longer than a standard King (76" × 80"). It's 4 inches narrower in width (72" vs 76"), making it perfect for taller sleepers or long, narrow rooms. Originally designed in 1960s Los Angeles for upscale homes, it remains the go-to choice for individuals over 6'2" who need maximum legroom.`}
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
              <p className="text-2xl font-bold text-foreground">72" × 84"</p>
              <p className="text-sm text-muted-foreground">183 × 213 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Tall individuals, couples with one tall partner</p>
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
            <div className="bg-card rounded-xl border border-border p-4 sm:p-8">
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

            <div id="dimensions" className="bg-card rounded-xl border border-border p-4 sm:p-8">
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
                You can also visit our <Link to="/" className="text-accent underline underline-offset-2 hover:text-accent/80">bed dimensions guide</Link> for a complete overview of every mattress size.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div id="recommendation" className="bg-secondary/30 rounded-2xl p-5 sm:p-8 md:p-12 text-center">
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
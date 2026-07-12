import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import AIOverview from "@/components/AIOverview";
import TableOfContents from "@/components/TableOfContents";
import { getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ruler, Users, Home, Check, Star } from "lucide-react";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";

const QueenSizePage = () => {
  const size = getMattressSizeById("queen")!;
  
  const features = [
    "60 inches wide × 80 inches long (152 cm × 203 cm)",
    "Equivalent to 4,800 square inches or ~30,968 sq cm of sleeping surface",
    "America's #1 selling mattress size — accounts for ~47% of all US mattress sales",
    "Provides 30 inches of personal width per partner for couples",
    "Shares the same 80-inch length as King and Twin XL mattresses",
    "Recommended minimum room size: 10' × 10' (100 sq ft or 9.3 m²)",
  ];

  const prosAndCons = {
    pros: [
      "Most popular mattress size in North America — widest availability of sheets, frames, and accessories at competitive prices",
      "Fits comfortably in standard 10 × 10-foot bedrooms, which most homes and apartments have",
      "Provides a balanced 30 inches of personal width per partner — adequate for most couples",
      "Significantly more affordable than King or California King for mattress, frame, and bedding",
      "Easier to move through hallways and doorways compared to King-size mattresses",
      "Universal guest room standard — accommodates both single sleepers and couples comfortably",
    ],
    cons: [
      "Only 30 inches per person for couples — restless sleepers or larger individuals may feel cramped",
      "Not practical for families who co-sleep with children or large pets regularly",
      "8 inches less personal width per partner compared to a King (30\" vs 38\")",
      "At 80 inches long, may feel short for sleepers over 6'4\" who need extra legroom",
    ],
  };

  const faqs = [
    {
      question: "What are the exact dimensions of a Queen size bed?",
      answer: "A Queen size bed measures exactly 60 inches wide by 80 inches long, which equals 152 cm × 203 cm in metric. It provides 4,800 square inches (approximately 33.3 square feet or 3.1 square meters) of total sleeping surface — making it the most popular mattress size in the United States.",
    },
    {
      question: "Why is the Queen mattress the most popular size in America?",
      answer: "Queen mattresses account for approximately 47% of all US mattress sales because they strike the ideal balance between sleeping space and room compatibility. They fit standard 10 × 10-foot bedrooms (common in most homes), provide adequate space for couples, and cost significantly less than King or Cal King options for mattress, frame, and bedding.",
    },
    {
      question: "Is a Queen bed big enough for two adults to sleep comfortably?",
      answer: "A Queen provides 30 inches of personal width per partner, which is comfortable for most average-sized couples. However, if either partner is a restless sleeper, larger-framed, or if you co-sleep with pets or children, a King (38 inches per person) offers noticeably more breathing room. The 8-inch-per-person difference is meaningful for sleep quality.",
    },
    {
      question: "What size room do I need for a Queen bed?",
      answer: "A Queen bed requires a minimum room size of 10 feet × 10 feet (100 square feet or about 9.3 square meters). This allows roughly 24 inches of clearance on each accessible side for walking paths. An ideal setup is a 10 × 12-foot room, which leaves space for nightstands, a dresser, and comfortable movement around the bed.",
    },
    {
      question: "Queen vs King: Which should I choose?",
      answer: "Choose Queen if your bedroom is 10 × 10 to 11 × 11 feet, you're budget-conscious, or 30 inches of personal width per partner feels adequate. Choose King if your room is at least 12 × 12 feet, you want 38 inches per person, or you co-sleep with children or pets. The King costs 15-25% more for mattress and bedding.",
    },
    {
      question: "What is the difference between a Queen and a Full/Double bed?",
      answer: "A Queen (60\" × 80\") is 6 inches wider and 5 inches longer than a Full/Double (54\" × 75\"). This seemingly small difference is significant — the Queen provides 750 more square inches of sleeping surface and, critically, 5 extra inches of length that accommodates sleepers up to about 6'4\". The Full's 75-inch length can feel restrictive for adults over 5'10\".",
    },
    {
      question: "How much does a Queen size mattress cost compared to other sizes?",
      answer: "Queen mattresses typically cost 15-25% less than King or California King models from the same brand. Average prices range from $500-$2,000 depending on construction type (innerspring, memory foam, hybrid, or latex). Bedding and accessories are also the most competitively priced due to Queen's market dominance and production volume.",
    },
  ];

  const relatedSizes = [
    { name: "King", width: 76, length: 80, description: "16 inches wider, same length" },
    { name: "Full/Double", width: 54, length: 75, description: "6 inches narrower, 5 inches shorter" },
    { name: "California King", width: 72, length: 84, description: "longer for tall sleepers" },
    { name: "Twin XL", width: 38, length: 80, description: "same length, single-sleeper width" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Queen Bed Dimensions — 60×80 Inches, America's Best-Selling Size (2026)</title>
        <meta name="description" content="Queen beds are 60 inches wide by 80 inches long (152×203 cm), giving each partner 30 inches of personal width. Fits bedrooms 10×10 ft and up. Queen vs King and Full comparisons included." />
        <link rel="alternate" hrefLang="en" href="https://www.kingsizebeddimensions.com/queen-size-bed-dimensions" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kingsizebeddimensions.com/queen-size-bed-dimensions" />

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
      <PageSeo pageKey="queen" />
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
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Queen Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The Queen size mattress is America's most popular choice, offering the perfect balance of sleeping space and room compatibility.
            </p>
          </div>

          <TableOfContents items={[
            { id: "quick-answer", label: "Quick Answer & Key Facts" },
            { id: "visual", label: "Bed Size Visual" },
            { id: "popularity", label: "Why Queen Size Is #1" },
            { id: "specifications", label: "Queen Size Specifications" },
            { id: "dimensions", label: "Dimensions in All Units" },
            { id: "pros-cons", label: "Pros & Cons" },
            { id: "comparisons", label: "Size Comparisons" },
            { id: "recommendation", label: "Get a Recommendation" },
          ]} />

          {/* AI Overview Section */}
          <div id="quick-answer">
          <AIOverview
            sizeName="Queen"
            widthInches={60}
            lengthInches={80}
            widthCm={152}
            lengthCm={203}
            surfaceAreaSqIn={4800}
            surfaceAreaSqFt={33.3}
            minRoomSize="10' × 10' (100 sq ft / 9.3 m²)"
            bestFor={["Couples in standard-sized bedrooms", "Single adults who want generous personal space", "Guest rooms that accommodate both singles and couples", "Budget-conscious buyers seeking value", "Apartments and homes with 10×10 ft bedrooms"]}
            description={`The Queen is the most popular mattress size in America, accounting for approximately 47% of all US mattress sales. At 60 inches wide, it provides 30 inches of personal space per partner — adequate for most couples while fitting standard 10 × 10-foot bedrooms that are common in most homes and apartments.`}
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
              <p className="text-2xl font-bold text-foreground">60" × 80"</p>
              <p className="text-sm text-muted-foreground">152 × 203 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Couples, single adults who want space</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-4 sm:p-6 text-center">
              <Home className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Min Room Size</h3>
              <p className="text-2xl font-bold text-foreground">10' × 10'</p>
              <p className="text-sm text-muted-foreground">100 sq ft</p>
            </div>
          </div>

          {/* Why Queen is Popular */}
          <div id="popularity" className="bg-accent/5 rounded-xl border border-accent/20 p-8 mb-12">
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
          <div id="specifications" className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="bg-card rounded-xl border border-border p-4 sm:p-8">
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

            <div id="dimensions" className="bg-card rounded-xl border border-border p-4 sm:p-8">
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
                For a quick reference of all standard dimensions, check our <Link to="/" className="text-accent underline underline-offset-2 hover:text-accent/80">complete bed size chart</Link>.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div id="recommendation" className="bg-secondary/30 rounded-2xl p-5 sm:p-8 md:p-12 text-center">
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
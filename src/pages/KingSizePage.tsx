import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import { mattressSizes, getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ruler, Users, Home, Check } from "lucide-react";

const KingSizePage = () => {
  const size = getMattressSizeById("king")!;
  
  const features = [
    "76 inches wide × 80 inches long",
    "193 cm × 203 cm",
    "6,080 square inches of sleeping space",
    "Equivalent to two Twin XL mattresses side by side",
    "Recommended room size: 12' × 12' minimum",
  ];

  const prosAndCons = {
    pros: [
      "Maximum space for couples",
      "Great for co-sleeping with children or pets",
      "Each sleeper gets 38 inches of personal space",
      "Reduces motion transfer between partners",
      "Luxurious, hotel-like sleep experience",
    ],
    cons: [
      "Requires a large bedroom (12×12 ft minimum)",
      "More expensive than smaller sizes",
      "Heavier and harder to move",
      "Bedding and accessories cost more",
      "May not fit through narrow doorways",
    ],
  };

  return (
    <div className="min-h-screen bg-background">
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
              King Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The King size mattress is the widest standard mattress size, offering maximum sleeping space for couples and families.
            </p>
          </div>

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
              <p className="text-2xl font-bold text-foreground">76" × 80"</p>
              <p className="text-sm text-muted-foreground">193 × 203 cm</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Best For</h3>
              <p className="text-muted-foreground">Couples, families with pets or children</p>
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
            {/* Features */}
            <div className="bg-card rounded-xl border border-border p-8">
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
            <div className="bg-card rounded-xl border border-border p-8">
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

          {/* CTA */}
          <div className="bg-secondary/30 rounded-2xl p-8 md:p-12 text-center">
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

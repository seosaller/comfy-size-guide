import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MattressVisual from "@/components/MattressVisual";
import OverlayVisual from "@/components/OverlayVisual";
import SizeCard from "@/components/SizeCard";
import UnitToggle from "@/components/UnitToggle";
import RoomSizeRecommendation from "@/components/RoomSizeRecommendation";
import RoomLayoutPreview from "@/components/RoomLayoutPreview";
import { mattressSizes } from "@/data/mattressSizes";
import { useUnitToggle } from "@/hooks/useUnitToggle";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Scale, Calculator, HelpCircle } from "lucide-react";

const Index = () => {
  const [selectedSize, setSelectedSize] = useState<string>("queen");
  const { unit } = useUnitToggle();

  const features = [
    {
      icon: Scale,
      title: "Compare Sizes",
      description: "Overlay different mattress sizes to see the difference visually.",
      link: "/compare",
    },
    {
      icon: Calculator,
      title: "Room Calculator",
      description: "Check if your desired mattress fits perfectly in your bedroom.",
      link: "/calculator",
    },
    {
      icon: HelpCircle,
      title: "Size Quiz",
      description: "Answer a few questions to get personalized size recommendations.",
      link: "/quiz",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-10 md:py-14 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <div className="text-center max-w-3xl mx-auto mb-6 animate-slide-up">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
                Find Your Perfect{" "}
                <span className="text-accent">Mattress Size</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Compare all standard mattress dimensions, visualize sizes in your room, and discover which size is right for you.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Link to="/quiz">
                <Button variant="warm" size="lg">
                  Take the Size Quiz
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/compare">
                <Button variant="outline" size="lg">
                  Compare Sizes
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive Size Chart */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Mattress Size Chart
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Click on any size to learn more. All dimensions shown in US standard measurements.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Column - Visual Charts */}
              <div className="space-y-8">
                {/* Colored Size Chart */}
                <div className="bg-card rounded-2xl border border-border p-6 shadow-soft">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-6 text-center">
                    Visual Size Comparison
                  </h3>
                  <MattressVisual
                    selectedSize={selectedSize}
                    onSelectSize={setSelectedSize}
                  />
                  <p className="text-center text-sm text-muted-foreground mt-4">
                    Sizes shown to scale. Click to select.
                  </p>
                </div>

                {/* Overlay Visual */}
                <div className="bg-card rounded-2xl border border-border p-6 shadow-soft">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-6 text-center">
                    Overlay Comparison
                  </h3>
                  <OverlayVisual
                    selectedSize={selectedSize}
                    onSelectSize={setSelectedSize}
                  />
                </div>

                {/* Room Size Recommendations */}
                <RoomSizeRecommendation selectedSize={selectedSize} />

                {/* Room Layout Preview */}
                <RoomLayoutPreview />
              </div>

              {/* Size Cards - Right/Bottom */}
              <div className="space-y-4">
                {mattressSizes.map((size) => (
                  <SizeCard
                    key={size.id}
                    size={size}
                    isSelected={selectedSize === size.id}
                    onClick={() => setSelectedSize(size.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Size Table */}
        <section className="py-12 md:py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Quick Reference Table
              </h2>
              <p className="text-muted-foreground mb-4">
                All measurements in {unit === "imperial" ? "inches" : "centimeters"}
              </p>
              <UnitToggle />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-card rounded-xl border border-border overflow-hidden">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="px-6 py-4 text-left font-semibold">Size</th>
                    <th className="px-6 py-4 text-center font-semibold">Width</th>
                    <th className="px-6 py-4 text-center font-semibold">Length</th>
                    <th className="px-6 py-4 text-center font-semibold hidden md:table-cell">Surface Area</th>
                    <th className="px-6 py-4 text-left font-semibold hidden lg:table-cell">Best For</th>
                  </tr>
                </thead>
                <tbody>
                  {mattressSizes.map((size, index) => (
                    <tr
                      key={size.id}
                      className={`border-t border-border transition-colors hover:bg-secondary/50 ${
                        index % 2 === 0 ? "bg-card" : "bg-secondary/20"
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-3 h-8 rounded-full"
                            style={{ backgroundColor: size.color }}
                          />
                          <span className="font-semibold text-foreground">{size.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-foreground font-medium">
                          {unit === "imperial" ? `${size.width}"` : `${size.widthCm} cm`}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-foreground font-medium">
                          {unit === "imperial" ? `${size.length}"` : `${size.lengthCm} cm`}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center hidden md:table-cell">
                        <span className="text-foreground">
                          {unit === "imperial" 
                            ? `${(size.width * size.length).toLocaleString()} sq in`
                            : `${(size.widthCm * size.lengthCm).toLocaleString()} sq cm`
                          }
                        </span>
                      </td>
                      <td className="px-6 py-4 hidden lg:table-cell">
                        <span className="text-muted-foreground">
                          {size.bestFor.slice(0, 2).join(", ")}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                More Tools to Help You Decide
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Use our interactive tools to make the perfect choice for your sleep needs.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {features.map((feature) => (
                <Link
                  key={feature.link}
                  to={feature.link}
                  className="group p-8 bg-card rounded-2xl border border-border hover:border-accent/50 transition-all duration-300 hover-lift"
                >
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                    <feature.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                  <div className="flex items-center gap-2 text-accent font-medium">
                    Try it now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;

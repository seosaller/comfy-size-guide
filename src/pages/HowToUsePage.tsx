import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, MousePointer, Scale, Calculator, HelpCircle, BookOpen } from "lucide-react";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";

const HowToUsePage = () => {
  const steps = [
    {
      icon: MousePointer,
      title: "1. Explore the Size Chart",
      description: "Start by browsing our interactive mattress size chart on the homepage. Click on any size to see detailed dimensions, descriptions, and who it's best suited for.",
      link: "/",
      linkText: "Go to Size Chart",
    },
    {
      icon: Scale,
      title: "2. Compare Multiple Sizes",
      description: "Use our comparison tool to overlay different mattress sizes. Toggle sizes on and off to see how they stack up against each other visually and in specifications.",
      link: "/compare",
      linkText: "Try Size Comparison",
    },
    {
      icon: Calculator,
      title: "3. Check Your Room Fit",
      description: "Enter your bedroom dimensions in our Room Calculator. We'll show you which mattress sizes fit with proper clearance for walking and furniture placement.",
      link: "/calculator",
      linkText: "Use Room Calculator",
    },
    {
      icon: HelpCircle,
      title: "4. Take the Size Quiz",
      description: "Answer a few quick questions about your sleeping situation, height, room size, and preferences. We'll provide personalized mattress size recommendations.",
      link: "/quiz",
      linkText: "Start the Quiz",
    },
    {
      icon: BookOpen,
      title: "5. Read Our FAQ",
      description: "Have more questions? Our FAQ section covers common queries about mattress sizes, international standards, sheets, and room requirements.",
      link: "/faq",
      linkText: "Browse FAQ",
    },
  ];

  const tips = [
    "Measure your bedroom before shopping - include doorways and stairs for delivery access",
    "Consider who will be sleeping on the mattress (single, couple, with pets)",
    "Account for nightstands and other bedroom furniture in your space planning",
    "Taller individuals (6'+ or 183cm+) should consider Twin XL, Queen, King, or California King",
    "Two Twin XL mattresses equal one King - great for adjustable bases",
    "Allow 2-3 feet of walking space on at least two sides of the bed",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>How to Pick the Right Mattress Size — Step-by-Step (2026)</title>
        <meta name="description" content="Use our free size chart, visual comparison tool, room calculator, and personalized quiz to figure out exactly which bed fits your space and sleep style." />
        
        <meta property="og:title" content="How to Use Our Mattress Size Tools" />
        <meta property="og:description" content="Step-by-step guide to our size chart, comparison tool, room calculator, and quiz." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/how-to-use" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kingsizebeddimensions.com" },
              { "@type": "ListItem", position: 2, name: "How to Use", item: "https://www.kingsizebeddimensions.com/how-to-use" },
            ],
          })}
        </script>
      </Helmet>
      <PageSeo pageKey="how-to-use" />
      <Header />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              How to Use King Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Follow these simple steps to find your perfect mattress size. Our tools make it easy to compare, calculate, and decide with confidence.
            </p>
          </div>

          {/* Steps */}
          <div className="max-w-4xl mx-auto mb-20">
            <div className="space-y-8">
              {steps.map((step) => (
                <div
                  key={step.title}
                  className="flex flex-col md:flex-row gap-6 p-6 md:p-8 bg-card rounded-2xl border border-border hover-lift transition-all"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center">
                      <step.icon className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="font-serif text-xl font-semibold text-foreground mb-2">
                      {step.title}
                    </h2>
                    <p className="text-muted-foreground mb-4">{step.description}</p>
                    <Link to={step.link}>
                      <Button variant="outline" size="sm">
                        {step.linkText}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips Section */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-secondary/30 rounded-2xl p-8 md:p-12">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
                Pro Tips for Choosing Your Mattress Size
              </h2>
              <ul className="space-y-4">
                {tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-accent">{index + 1}</span>
                    </div>
                    <span className="text-foreground">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default HowToUsePage;

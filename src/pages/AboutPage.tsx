import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Moon, Target, Heart, Lightbulb } from "lucide-react";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";

const AboutPage = () => {
  const values = [
    {
      icon: Target,
      title: "Accuracy First",
      description: "We check common U.S. mattress sizes against published size charts.",
    },
    {
      icon: Heart,
      title: "User-Focused",
      description: "Our tools let you compare mattress footprints and estimate the floor space left over.",
    },
    {
      icon: Lightbulb,
      title: "Corrections",
      description: "If you find a number or link that looks wrong, send us the page and the product or source you checked.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/about" />
        <title>About King Size Bed Dimensions | Sources and Methods</title>
        <meta name="description" content="See where our U.S. mattress dimensions come from, how we convert units and how to report a correction." />
        
        <meta property="og:title" content="About King Size Bed Dimensions" />
        <meta property="og:description" content="Accurate mattress dimensions and interactive tools to help you choose the right bed size." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/about" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kingsizebeddimensions.com" },
              { "@type": "ListItem", position: 2, name: "About Us", item: "https://www.kingsizebeddimensions.com/about" },
            ],
          })}
        </script>
      </Helmet>
      <PageSeo pageKey="about" />
      <Header />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Moon className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              About King Size Bed Dimensions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A reference for comparing U.S. mattress sizes and planning space around a bed.
            </p>
          </div>

          {/* Story */}
          <div className="max-w-3xl mx-auto mb-20">
            <div className="prose prose-lg">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6">
                Where the measurements come from
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>The <Link to="/" className="underline underline-offset-2">U.S. mattress size chart</Link> uses the typical sizes published by <a className="underline" href="https://casper.com/pages/mattress-size-comparison-guide">Casper</a> and <a className="underline" href="https://www.nestbedding.com/pages/mattress-size-guide">Nest Bedding</a>. Product measurements can vary. Use the maker’s specifications when buying a mattress, frame or fitted sheet.</p>
                <p>We list width before length. To convert inches to centimeters, we multiply by 2.54 and round to the nearest whole centimeter. The <Link to="/calculator" className="underline underline-offset-2">bedroom fit calculator</Link> uses typical mattress footprints and fixed clearance allowances. Confirm the space around the frame in your own room.</p>
                <p>Two mattresses with the same size label can have different finished measurements. For example, <a className="underline" href="https://help.sealy.com/hc/en-us/articles/4419596498455-What-are-the-mattress-dimensions">Sealy’s model specifications</a> show several lengths for mattresses labeled king. Our room examples use typical dimensions and simple subtraction. The frame checker uses the outside dimensions you enter.</p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
              What We Stand For
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value) => (
                <div key={value.title} className="text-center p-8 bg-card rounded-2xl border border-border">
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-secondary/30 rounded-2xl p-8 md:p-12">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                Get in Touch
              </h2>
              <p className="text-muted-foreground mb-4">
                Have questions, suggestions, or feedback? We'd love to hear from you.
              </p>
              <a
                href="mailto:hello@kingsizebeddimensions.com"
                className="text-accent hover:underline font-medium"
              >
                hello@kingsizebeddimensions.com
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;

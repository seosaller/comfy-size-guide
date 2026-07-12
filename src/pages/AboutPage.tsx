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
      description: "We provide precise, verified measurements from official sources so you can make informed decisions.",
    },
    {
      icon: Heart,
      title: "User-Focused",
      description: "Every tool we build is designed with your needs in mind - simple, intuitive, and genuinely helpful.",
    },
    {
      icon: Lightbulb,
      title: "Always Improving",
      description: "We continuously update our tools and content based on user feedback and industry changes.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>About King Size Bed Dimensions — Who We Are (2026)</title>
        <meta name="description" content="We built this site because finding accurate mattress measurements shouldn't be hard. Verified dimensions, interactive tools, and zero fluff — that's our promise." />
        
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
              Your trusted resource for mattress size information, comparison tools, and buying guidance.
            </p>
          </div>

          {/* Story */}
          <div className="max-w-3xl mx-auto mb-20">
            <div className="prose prose-lg">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Buying a mattress should be simple, but navigating the world of mattress sizes can be surprisingly confusing. Twin, Twin XL, Full, Double, Queen, King, California King - what do they all mean, and which one is right for you?
                </p>
                <p>
                  We created King Size Bed Dimensions to cut through the confusion. Our mission is to provide clear, accurate, and easy-to-understand mattress size information that helps you make the right choice for your sleep needs.
                </p>
                <p>
                  Whether you're buying your first mattress, upgrading to a larger size, or trying to figure out if that King bed will fit in your bedroom, we've got the tools and information you need.
                </p>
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

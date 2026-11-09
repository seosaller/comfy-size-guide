import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/privacy" />
        <title>Privacy Policy — King Size Bed Dimensions</title>
        <meta name="description" content="Privacy policy for King Size Bed Dimensions. Learn how we collect, use, and protect your data." />
        <meta name="robots" content="index, follow" />
        
        <meta property="og:title" content="Privacy Policy — King Size Bed Dimensions" />
        <meta property="og:description" content="Privacy policy for King Size Bed Dimensions. Learn how we collect, use, and protect your data." />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/privacy" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kingsizebeddimensions.com" },
              { "@type": "ListItem", position: 2, name: "Privacy Policy", item: "https://www.kingsizebeddimensions.com/privacy" },
            ],
          })}
        </script>
      </Helmet>
      <Header />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8">
              Privacy Policy
            </h1>

            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground mb-8">
                Last updated: January 5, 2026
              </p>

              <div className="space-y-8 text-foreground">
                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Introduction</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Welcome to King Size Bed Dimensions. We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you visit our website.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Information We Collect</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We collect minimal information to provide our services:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Usage data (pages visited, time spent, browser type)</li>
                    <li>Quiz responses (stored locally, not on our servers)</li>
                    <li>Device information for optimization purposes</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">How We Use Your Information</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We use the information we collect to:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Provide and maintain our mattress size tools</li>
                    <li>Improve user experience and website performance</li>
                    <li>Analyze usage patterns to enhance our content</li>
                    <li>Ensure the security of our website</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Cookies</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We use essential cookies to ensure our website functions properly. We may also use analytics cookies to understand how visitors interact with our website. You can control cookie preferences through your browser settings.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Third-Party Services</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may use third-party services like Google Analytics to help us understand website usage. These services have their own privacy policies, and we encourage you to review them.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Data Security</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We implement appropriate security measures to protect your information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Your Rights</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    You have the right to access, correct, or delete any personal information we may have about you. Since we collect minimal data, most of which is anonymized, you can also clear your browser's local storage to remove any stored preferences.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have any questions about this Privacy Policy, please contact us at{" "}
                    <a href="mailto:hello@kingsizebeddimensions.com" className="text-accent hover:underline">
                      hello@kingsizebeddimensions.com
                    </a>
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      <p className="mx-auto my-6 max-w-3xl px-4 text-muted-foreground">See the <Link to="/terms" className="underline underline-offset-2">terms of service</Link> for information about using our guides and tools.</p>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPage;

import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/terms" />
        <title>Terms of Service — King Size Bed Dimensions</title>
        <meta name="description" content="Terms of service for King Size Bed Dimensions website." />
        <meta name="robots" content="index, follow" />
        
        <meta property="og:title" content="Terms of Service — King Size Bed Dimensions" />
        <meta property="og:description" content="Terms of service for King Size Bed Dimensions website." />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/terms" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kingsizebeddimensions.com" },
              { "@type": "ListItem", position: 2, name: "Terms of Service", item: "https://www.kingsizebeddimensions.com/terms" },
            ],
          })}
        </script>
      </Helmet>
      <Header />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8">
              Terms of Service
            </h1>

            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground mb-8">
                Last updated: January 5, 2026
              </p>

              <div className="space-y-8 text-foreground">
                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Agreement to Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    By accessing and using King Size Bed Dimensions, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Use of Our Service</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    King Size Bed Dimensions provides mattress size information and comparison tools for educational purposes. You agree to use our services only for lawful purposes and in accordance with these terms.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    You may not:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-2">
                    <li>Use our services in any way that violates applicable laws</li>
                    <li>Attempt to gain unauthorized access to our systems</li>
                    <li>Copy or redistribute our content without permission</li>
                    <li>Use automated tools to scrape or extract data</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Intellectual Property</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    All content on King Size Bed Dimensions, including text, graphics, logos, and tools, is the property of King Size Bed Dimensions and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our express permission.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Disclaimer</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    The information provided on King Size Bed Dimensions is for general informational purposes only. While we strive for accuracy, mattress sizes may vary slightly between manufacturers. Always verify dimensions with the specific mattress manufacturer before making a purchase.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Limitation of Liability</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    King Size Bed Dimensions and its operators shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or services. Our total liability shall not exceed the amount you paid to use our services (if any).
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Third-Party Links</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our website may contain links to third-party websites. We are not responsible for the content, privacy policies, or practices of any third-party sites. We encourage you to review their terms before engaging with them.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Changes to Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of our services after changes are posted constitutes acceptance of the modified terms.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Governing Law</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    These terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl font-bold mb-4">Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have any questions about these Terms of Service, please contact us at{" "}
                    <a href="mailto:hello@kingsizebeddimensions.com" className="text-accent hover:underline">
                      hello@kingsizebeddimensions.com
                    </a>
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      <p className="mx-auto my-6 max-w-3xl px-4 text-muted-foreground">Read the <Link to="/privacy" className="underline underline-offset-2">privacy policy</Link> for information about cookies and how the site handles data.</p>
      </main>

      <Footer />
    </div>
  );
};

export default TermsPage;

import ScaledMattressIllustration from "@/components/ScaledMattressIllustration";
import Header from "@/components/Header";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { mattressSizes } from "@/data/mattressSizes";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import MattressVisual from "@/components/MattressVisual";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";

const ComparePage = () => {
  const [selectedSizes, setSelectedSizes] = useState<string[]>(["twin", "queen", "king"]);

  const toggleSize = (id: string) => {
    setSelectedSizes((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const scale = 2.2;
  const maxLength = Math.max(...mattressSizes.map((s) => s.length));

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/compare" />
        <title>Compare Mattress Sizes Side by Side | Twin to King</title>
        <meta name="description" content="See six U.S. mattress sizes at the same scale. Compare widths and lengths for queen vs. king, twin vs. Twin XL and more." />
        <link rel="alternate" hrefLang="en" href="https://www.kingsizebeddimensions.com/compare" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kingsizebeddimensions.com/compare" />
        <meta property="og:title" content="Compare All Mattress Sizes — Visual Overlay Tool" />
        <meta property="og:description" content="See every US mattress size overlaid to scale. Compare Twin through California King dimensions instantly." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/compare" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Compare Mattress Sizes — Visual Overlay" />
        <meta name="twitter:description" content="Overlay all US mattress sizes to compare dimensions visually." />
        <meta name="twitter:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://www.kingsizebeddimensions.com/compare",
            url: "https://www.kingsizebeddimensions.com/compare",
            name: "Compare Mattress Sizes Visually — Twin to King Side by Side",
            description: "See every US bed size overlaid to scale in one view. Toggle Twin, Full, Queen, King & Cal King on and off to compare width, length, and surface area instantly.",
            isPartOf: {
              "@type": "WebSite",
              "@id": "https://www.kingsizebeddimensions.com/#website",
              name: "King Size Bed Dimensions",
              url: "https://www.kingsizebeddimensions.com",
            },
                    inLanguage: "en-US",
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Dataset",
            name: "US Standard Mattress Size Dimensions",
            description: "Complete dataset of all 6 standard US mattress sizes with width, length, and surface area in both imperial and metric units.",
            url: "https://www.kingsizebeddimensions.com/compare",
            keywords: ["mattress sizes", "bed dimensions", "Twin", "Full", "Queen", "King", "California King", "mattress comparison"],
            creator: {
              "@type": "Organization",
              name: "King Size Bed Dimensions",
              url: "https://www.kingsizebeddimensions.com",
            },
            variableMeasured: [
              { "@type": "PropertyValue", name: "Width", unitCode: "INH", description: "Mattress width in inches" },
              { "@type": "PropertyValue", name: "Length", unitCode: "INH", description: "Mattress length in inches" },
              { "@type": "PropertyValue", name: "Width (metric)", unitCode: "CMT", description: "Mattress width in centimeters" },
              { "@type": "PropertyValue", name: "Length (metric)", unitCode: "CMT", description: "Mattress length in centimeters" },
            ],
            measurementTechnique: "US standard mattress industry specifications",
            license: "https://creativecommons.org/licenses/by/4.0/",
            isAccessibleForFree: true,
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "US Mattress Size Comparison",
            description: "All 6 standard US mattress sizes compared by dimensions.",
            numberOfItems: 6,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Twin — 38\" × 75\" (97 × 191 cm)", url: "https://www.kingsizebeddimensions.com/twin-size-bed-dimensions" },
              { "@type": "ListItem", position: 2, name: "Twin XL — 38\" × 80\" (97 × 203 cm)", url: "https://www.kingsizebeddimensions.com/twin-xl-size-bed-dimensions" },
              { "@type": "ListItem", position: 3, name: "Full/Double — 54\" × 75\" (137 × 191 cm)", url: "https://www.kingsizebeddimensions.com/full-size-bed-dimensions" },
              { "@type": "ListItem", position: 4, name: "Queen — 60\" × 80\" (152 × 203 cm)", url: "https://www.kingsizebeddimensions.com/queen-size-bed-dimensions" },
              { "@type": "ListItem", position: 5, name: "King — 76\" × 80\" (193 × 203 cm)", url: "https://www.kingsizebeddimensions.com/king-size-bed-dimensions" },
              { "@type": "ListItem", position: 6, name: "California King — 72\" × 84\" (183 × 213 cm)", url: "https://www.kingsizebeddimensions.com/california-king-size-bed-dimensions" },
            ],
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kingsizebeddimensions.com" },
              { "@type": "ListItem", position: 2, name: "Compare Sizes", item: "https://www.kingsizebeddimensions.com/compare" },
            ],
          })}
        </script>
      </Helmet>
      <PageSeo pageKey="compare" />
      <Header />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Compare Mattress Sizes
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select multiple sizes to see them overlaid and compare dimensions side by side. View our{" "}
              <Link to="/" className="text-accent underline underline-offset-2 hover:text-accent/80">complete bed dimensions guide</Link> for individual size breakdowns.
            </p>
          </div>

          {/* Simple Size Chart */}
          <div className="bg-card rounded-2xl border border-border p-8 mb-12">
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 text-center">
              All Mattress Sizes
            </h2>
            <MattressVisual 
              selectedSize={selectedSizes[0]} 
              onSelectSize={(id) => toggleSize(id)}
            />
          </div>

          <section className="mx-auto mb-8 max-w-3xl text-center" aria-label="Common mattress comparisons">
            <h2 className="mb-3 font-serif text-2xl font-semibold">Compare two sizes</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                { label: "Queen vs. king", sizes: ["queen", "king"] },
                { label: "King vs. California king", sizes: ["king", "california-king"] },
                { label: "Full vs. queen", sizes: ["full", "queen"] },
                { label: "Twin vs. Twin XL", sizes: ["twin", "twin-xl"] },
              ].map(({ label, sizes }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setSelectedSizes(sizes)}
                  aria-pressed={selectedSizes.length === sizes.length && sizes.every((size) => selectedSizes.includes(size))}
                  className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted aria-pressed:border-accent aria-pressed:bg-accent/10"
                >
                  {label}
                </button>
              ))}
            </div>
          </section>

          {/* Size Toggles */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {mattressSizes.map((size) => {
              const isSelected = selectedSizes.includes(size.id);
              return (
                <button
                  key={size.id}
                  onClick={() => toggleSize(size.id)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all duration-300 ${
                    isSelected
                      ? "border-accent bg-accent/10 text-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-accent/50"
                  }`}
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: size.color }}
                  />
                  <span className="font-medium">{size.name}</span>
                  {isSelected ? (
                    <Eye className="w-4 h-4 text-accent" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Visual Comparison */}
          <div className="bg-card rounded-2xl border border-border p-8 mb-12">
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 text-center">
              Overlay Comparison
            </h2>
            <div className="relative overflow-x-auto pb-4">
              <div
                className="relative mx-auto"
                style={{
                  width: 200 * scale + 40,
                  height: maxLength * scale + 40,
                }}
              >
                {mattressSizes
                  .filter((size) => selectedSizes.includes(size.id))
                  .sort((a, b) => b.width * b.length - a.width * a.length)
                  .map((size, index) => (
                    <div
                      key={size.id}
                      className="absolute bottom-4 left-1/2 rounded-lg border-2 transition-all duration-500"
                      style={{
                        width: size.width * scale,
                        height: size.length * scale,
                        transform: `translateX(-50%)`,
                        backgroundColor: `${size.color}25`,
                        borderColor: size.color,
                        zIndex: index + 1,
                      }}
                    >
                      <div className="absolute inset-0 opacity-40"><ScaledMattressIllustration /></div>
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                        <span
                          className="px-2 py-1 rounded text-xs font-medium text-foreground"
                          style={{ backgroundColor: `${size.color}40` }}
                        >
                          {size.name}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Sizes shown to scale for accurate visual comparison
            </p>
          </div>

<section id="king-vs-queen" className="my-10 rounded-xl border bg-card p-5 md:p-7">
  <h2 className="font-serif text-2xl font-bold mb-3">King vs. queen: what changes for two sleepers?</h2>
  <p>A nominal U.S. king is 76 × 80 inches; a queen is 60 × 80 inches. The king adds 16 inches of width and keeps the same length. Split that width evenly between two adults and the comparison is 38 inches each versus 30 inches each—8 extra inches per person.</p>
  <p className="mt-3">These figures describe mattress width, not a guarantee of comfort or a frame’s weight rating. Measure the outside frame before choosing the larger bed. In the same room, an extra 16 inches of centered bed width uses 8 inches from each side.</p>
  <p className="mt-3">See the <Link to="/king-size-bed-dimensions" className="underline">king dimensions in inches, feet and centimeters</Link> and <Link to="/queen-size-bed-dimensions" className="underline">queen mattress measurements</Link> for each size.</p>
</section>
          {/* Comparison Table */}
          {selectedSizes.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full bg-card rounded-xl border border-border overflow-hidden">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="px-6 py-4 text-left font-semibold">Attribute</th>
                    {mattressSizes
                      .filter((size) => selectedSizes.includes(size.id))
                      .map((size) => (
                        <th key={size.id} className="px-6 py-4 text-center font-semibold">
                          <div className="flex items-center justify-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: size.color }}
                            />
                            {size.name}
                          </div>
                        </th>
                      ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-border">
                    <td className="px-6 py-4 font-medium text-foreground">Width</td>
                    {mattressSizes
                      .filter((size) => selectedSizes.includes(size.id))
                      .map((size) => (
                        <td key={size.id} className="px-6 py-4 text-center text-foreground">
                          {size.width}" ({size.widthCm} cm)
                        </td>
                      ))}
                  </tr>
                  <tr className="border-t border-border bg-secondary/20">
                    <td className="px-6 py-4 font-medium text-foreground">Length</td>
                    {mattressSizes
                      .filter((size) => selectedSizes.includes(size.id))
                      .map((size) => (
                        <td key={size.id} className="px-6 py-4 text-center text-foreground">
                          {size.length}" ({size.lengthCm} cm)
                        </td>
                      ))}
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-6 py-4 font-medium text-foreground">Surface Area</td>
                    {mattressSizes
                      .filter((size) => selectedSizes.includes(size.id))
                      .map((size) => (
                        <td key={size.id} className="px-6 py-4 text-center text-foreground">
                          {(size.width * size.length).toLocaleString()} sq in
                        </td>
                      ))}
                  </tr>
                  <tr className="border-t border-border bg-secondary/20">
                    <td className="px-6 py-4 font-medium text-foreground">Best For</td>
                    {mattressSizes
                      .filter((size) => selectedSizes.includes(size.id))
                      .map((size) => (
                        <td key={size.id} className="px-6 py-4 text-center text-muted-foreground text-sm">
                          {size.bestFor.slice(0, 2).join(", ")}
                        </td>
                      ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      <p className="mx-auto my-6 max-w-3xl px-4 text-muted-foreground">A king adds 16 inches of width to a queen. A California king adds 4 inches of length to a standard king and gives up 4 inches of width. Once you have a shortlist, use the <Link to="/calculator" className="underline underline-offset-2">bedroom fit calculator</Link> and check the frame’s outside measurements.</p>
      </main>

      <Footer />
    </div>
  );
};

export default ComparePage;

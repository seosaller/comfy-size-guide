import FrameFitCheck from "@/components/FrameFitCheck";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { mattressSizes } from "@/data/mattressSizes";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, X, AlertTriangle } from "lucide-react";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";

const CalculatorPage = () => {
  const [roomWidth, setRoomWidth] = useState<string>("12");
  const [roomLength, setRoomLength] = useState<string>("14");
  const [unit, setUnit] = useState<"feet" | "meters">("feet");

  const changeUnit = (nextUnit: "feet" | "meters") => {
    if (unit === nextUnit) return;
    const multiplier = nextUnit === "meters" ? 0.3048 : 1 / 0.3048;
    const convert = (value: string) => value ? String(Number((Number(value) * multiplier).toFixed(4))) : "";
    setRoomWidth(convert(roomWidth));
    setRoomLength(convert(roomLength));
    setUnit(nextUnit);
  };

  const roomWidthInches = unit === "feet" ? parseFloat(roomWidth) * 12 : parseFloat(roomWidth) / 0.0254;
  const roomLengthInches = unit === "feet" ? parseFloat(roomLength) * 12 : parseFloat(roomLength) / 0.0254;

  const validDimensions = Number.isFinite(roomWidthInches) && Number.isFinite(roomLengthInches)
    && roomWidthInches > 0 && roomLengthInches > 0;

  const minClearance = 24; // inches on each side for walking
  const nightstandSpace = 20; // inches for nightstand

  const calculateFit = (mattressWidth: number, mattressLength: number) => {
    const availableWidth = roomWidthInches - (minClearance * 2);
    const availableLength = roomLengthInches - minClearance - nightstandSpace;

    const widthFit = mattressWidth <= availableWidth;
    const lengthFit = mattressLength <= availableLength;

    if (widthFit && lengthFit) {
      const remainingWidth = availableWidth - mattressWidth;
      const remainingLength = availableLength - mattressLength;
      if (remainingWidth > 36 && remainingLength > 24) {
        return "excellent";
      }
      return "good";
    }

    if (mattressWidth <= roomWidthInches && mattressLength <= roomLengthInches) {
      return "tight";
    }

    return "no";
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/calculator" />
        <title>Bedroom Fit Calculator | Will Your Mattress Fit?</title>
        <meta name="description" content="Enter your room width and length to estimate fit for six U.S. mattress sizes. Check the frame and furniture before buying." />
        <link rel="alternate" hrefLang="en" href="https://www.kingsizebeddimensions.com/calculator" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kingsizebeddimensions.com/calculator" />
        <meta property="og:title" content="Bedroom Size Calculator — Check Mattress Fit Instantly" />
        <meta property="og:description" content="Enter room dimensions and see which mattress sizes fit with comfortable clearance." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/calculator" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Room Size Calculator — Will Your Mattress Fit?" />
        <meta name="twitter:description" content="Enter your room dimensions to find out which mattress sizes fit comfortably." />
        <meta name="twitter:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://www.kingsizebeddimensions.com/calculator",
            url: "https://www.kingsizebeddimensions.com/calculator",
            name: "Bedroom Size Calculator — Will Your Mattress Fit?",
            description: "Plug in your bedroom dimensions in feet or meters and instantly see which mattress sizes fit with proper walking clearance. Works for Twin through California King.",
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
            "@type": "SoftwareApplication",
            name: "Bedroom Mattress Fit Calculator",
            description: "Free interactive tool that checks whether Twin, Full, Queen, King, or California King mattresses fit your room with proper walking clearance around the bed.",
            url: "https://www.kingsizebeddimensions.com/calculator",
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Web browser",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: "Room dimension input in feet or meters, Walking clearance calculation, Nightstand space allowance, Fit rating for all 6 US mattress sizes",
            author: {
              "@type": "Organization",
              name: "King Size Bed Dimensions",
              url: "https://www.kingsizebeddimensions.com",
            },
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kingsizebeddimensions.com" },
              { "@type": "ListItem", position: 2, name: "Room Calculator", item: "https://www.kingsizebeddimensions.com/calculator" },
            ],
          })}
        </script>
      </Helmet>
      <PageSeo pageKey="calculator" />
      <Header />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Room Size Calculator
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Enter the width and length of your room to see which bare mattress sizes fit in the orientation shown.
            </p>
          </div>

          {/* Room Input */}
          <div className="max-w-xl mx-auto mb-12">
            <div className="bg-card rounded-2xl border border-border p-8">
              <h2 className="font-serif text-xl font-semibold text-foreground mb-6">
                Enter Your Room Dimensions
              </h2>

              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => changeUnit("feet")}
                  aria-pressed={unit === "feet"}
                  className={`flex-1 py-2 rounded-lg border-2 transition-all ${
                    unit === "feet"
                      ? "border-accent bg-accent/10 text-foreground"
                      : "border-border text-muted-foreground hover:border-accent/50"
                  }`}
                >
                  Feet
                </button>
                <button
                  onClick={() => changeUnit("meters")}
                  aria-pressed={unit === "meters"}
                  className={`flex-1 py-2 rounded-lg border-2 transition-all ${
                    unit === "meters"
                      ? "border-accent bg-accent/10 text-foreground"
                      : "border-border text-muted-foreground hover:border-accent/50"
                  }`}
                >
                  Meters
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="room-width" className="block text-sm font-medium text-foreground mb-2">
                    Room Width ({unit})
                  </label>
                  <input
                    id="room-width"
                    type="number"
                    min="0"
                    step="any"
                    value={roomWidth}
                    onChange={(e) => setRoomWidth(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder={unit === "feet" ? "12" : "3.6"}
                  />
                </div>
                <div>
                  <label htmlFor="room-length" className="block text-sm font-medium text-foreground mb-2">
                    Room Length ({unit})
                  </label>
                  <input
                    id="room-length"
                    type="number"
                    min="0"
                    step="any"
                    value={roomLength}
                    onChange={(e) => setRoomLength(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder={unit === "feet" ? "14" : "4.2"}
                  />
                </div>
              </div>

              <p className="text-sm text-muted-foreground mt-4">
                The estimate reserves 24 inches on each side and 44 inches along the room’s length for walking space and furniture.
              </p>
            </div>
          </div>

          {!validDimensions && <p className="mb-6 text-center" role="status">Enter a width and length greater than zero to see results.</p>}
          {/* Results */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {validDimensions && mattressSizes.map((size) => {
              const fit = calculateFit(size.width, size.length);

              return (
                <div
                  key={size.id}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    fit === "excellent"
                      ? "border-green-500 bg-green-500/5"
                      : fit === "good"
                      ? "border-accent bg-accent/5"
                      : fit === "tight"
                      ? "border-yellow-500 bg-yellow-500/5"
                      : "border-destructive/50 bg-destructive/5"
                  }`}
                >
                  <img src={`/images/us-${size.id}-bed-art.svg`} alt={`${size.name} bed illustration`} width={800} height={800} loading="lazy" className="mx-auto mb-4 h-36 w-36 object-contain" />
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">
                        {size.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {size.width}" × {size.length}"
                      </p>
                      {fit !== "no" && (
                        <p className="mt-1 text-sm text-muted-foreground">
                          {((roomWidthInches - size.width) / 2).toFixed(1)} in per side and {(roomLengthInches - size.length).toFixed(1)} in at the foot before the frame.
                        </p>
                      )}
                    </div>
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        fit === "excellent"
                          ? "bg-green-500/20"
                          : fit === "good"
                          ? "bg-accent/20"
                          : fit === "tight"
                          ? "bg-yellow-500/20"
                          : "bg-destructive/20"
                      }`}
                    >
                      {fit === "excellent" || fit === "good" ? (
                        <Check
                          className={`w-5 h-5 ${
                            fit === "excellent" ? "text-green-600" : "text-accent"
                          }`}
                        />
                      ) : fit === "tight" ? (
                        <AlertTriangle className="w-5 h-5 text-yellow-600" />
                      ) : (
                        <X className="w-5 h-5 text-destructive" />
                      )}
                    </div>
                  </div>

                  <div
                    className={`px-3 py-2 rounded-lg text-sm font-medium ${
                      fit === "excellent"
                        ? "bg-green-500/20 text-green-700"
                        : fit === "good"
                        ? "bg-accent/20 text-accent"
                        : fit === "tight"
                        ? "bg-yellow-500/20 text-yellow-700"
                        : "bg-destructive/20 text-destructive"
                    }`}
                  >
                    {fit === "excellent"
                      ? "Excellent Fit - Plenty of space!"
                      : fit === "good"
                      ? "Good Fit - Comfortable clearance"
                      : fit === "tight"
                      ? "Tight Fit - Limited clearance"
                      : "Won't Fit - Room too small"}
                  </div>
                </div>
              );
            })}
          </div>

          <FrameFitCheck roomWidthInches={roomWidthInches} roomLengthInches={roomLengthInches} />

          {/* Legend */}
          <div className="mt-12 p-6 bg-secondary/30 rounded-xl">
            <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
              Understanding the Results
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-green-500" />
                <span className="text-sm text-foreground">Extra room on the sides and at the foot</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-accent" />
                <span className="text-sm text-foreground">Meets the calculator’s clearance allowances</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-yellow-500" />
                <span className="text-sm text-foreground">Tight - Less than 2 feet</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-destructive" />
                <span className="text-sm text-foreground">Won't Fit - Too large</span>
              </div>
            </div>
          </div>
        </div>
      <p className="mx-auto my-6 max-w-3xl px-4 text-muted-foreground">The results use mattress sizes. To check the real layout, measure the outside of the bed frame and mark it on the floor. If you are deciding between two beds, use the <Link to="/compare" className="underline underline-offset-2">side-by-side mattress comparison</Link>. For doors, drawers and delivery access, see the <Link to="/how-to-use" className="underline underline-offset-2">guide to measuring a bedroom</Link>.</p>
      </main>

      <Footer />
    </div>
  );
};

export default CalculatorPage;

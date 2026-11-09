import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import TableOfContents from "@/components/TableOfContents";
import PageSeo from "@/components/PageSeo";
import { getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const url = "https://www.kingsizebeddimensions.com/king-size-bed-dimensions";
const title = "King Bed Dimensions | 76 × 80 Inches";
const description = "A standard U.S. King mattress measures 76 × 80 inches (about 193 × 203 cm). Compare nearby sizes and check room, frame and sheet fit.";

const KingSizePage = () => {
  const size = getMattressSizeById("king")!;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
      </Helmet>
      <PageSeo pageKey="king" />
      <Header />
      <main className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm">
          <Link to="/" className="underline">Mattress size chart</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">King</span>
        </nav>
        <h1 className="font-serif text-3xl font-bold md:text-5xl">King Bed Dimensions</h1>
        <section id="quick-answer" aria-label="Quick answer" className="my-6 rounded-xl border bg-card p-5 md:p-7">
          <p className="text-lg">
            A standard U.S. king mattress is <strong>{size.width} inches wide and {size.length} inches long</strong>,
            or about <strong>{size.widthCm} × {size.lengthCm} cm</strong>. That is 6 feet 4 inches wide and 6 feet 8 inches long.
          </p>
        </section>
        <TableOfContents items={[
          { id: "dimensions", label: "Mattress measurements" },
          { id: "specifications", label: "Room and frame fit" },
          { id: "comparisons", label: "Sizes to compare" },
          { id: "recommendation", label: "Sheets and shopping tips" },
          { id: "faq", label: "Common questions" },
        ]} />
        <div id="visual" className="my-8 flex justify-center">
          <BedVisual size={size} />
        </div>
        <section id="dimensions" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">Mattress measurements</h2>
          <dl className="grid grid-cols-2 gap-4 rounded-xl border p-5 sm:grid-cols-3">
            <div><dt>Inches</dt><dd className="font-semibold">{size.width} × {size.length} in</dd></div>
            <div><dt>Feet and inches</dt><dd className="font-semibold">{Math.floor(size.width / 12)} ft {size.width % 12} in × {Math.floor(size.length / 12)} ft {size.length % 12} in</dd></div>
            <div><dt>Sleeping area</dt><dd className="font-semibold">{(size.width * size.length / 144).toFixed(1)} sq ft</dd></div>
          </dl>
          <p className="mt-3 text-muted-foreground">Sizes are listed width first. These are typical mattress dimensions. Check the maker’s product page for the exact size and depth.</p>
        </section>
        <section id="specifications" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">Will it fit your room?</h2>
          <p>In a 12 × 12-foot room, a centered king mattress leaves 34 inches on each side and 64 inches at the foot if the head is against the wall. Those numbers are for the mattress alone. A frame that is 82 inches wide and 86 inches long would leave 31 inches on each side and 58 inches at the foot in the same room.</p>
          <p className="mt-3">Try the <Link to="/calculator" className="underline">bedroom fit calculator</Link>, then mark the frame footprint on your floor with painter’s tape. Open the doors and drawers to see how much space you can actually use.</p>
        </section>
        <section id="comparisons" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">Sizes to compare</h2>
          <p>A <Link to="/queen-size-bed-dimensions" className="underline">queen mattress</Link> is 16 inches narrower than a king and the same length. A <Link to="/california-king-size-bed-dimensions" className="underline">California king</Link> is 4 inches narrower and 4 inches longer. Choose based on where you need the extra room, then use the <Link to="/compare" className="underline">side-by-side mattress comparison</Link> to see the difference to scale.</p>
        </section>
        <section id="recommendation" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">What to check before buying</h2>
          <p>A standard king and a split king take up the same space on paper. A split king usually uses two Twin XL mattresses. Buy fitted sheets for each half and confirm that the base fits both mattresses.</p>
          <p className="mt-3">Ask the seller for the packed dimensions too if the delivery route has a narrow stairway or a tight turn.</p>
        </section>
        <section id="faq" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">Common questions</h2>
          <h3 className="font-semibold">Will two regular twins make a king?</h3>
          <p className="mt-2">Two regular twins are 76 inches wide together and only 75 inches long. Two Twin XL mattresses reach the full 80-inch king length.</p>
          <h3 className="mt-5 font-semibold">Can a king bed fit in a 10 × 10-foot room?</h3>
          <p className="mt-2">The mattress fits on paper. Centered, it leaves 22 inches on each side before the frame and furniture. If you need access on both sides, a queen leaves 30 inches on each side in the same room.</p>
          <h3 className="mt-5 font-semibold">How wide is a king bed frame?</h3>
          <p className="mt-2">The outside width depends on the frame. Check the seller’s overall width, including the headboard or side rails. For mattress fit, check the inside opening as well.</p>
          <h3 className="mt-5 font-semibold">Does a split king take up more floor space?</h3>
          <p className="mt-2">A typical split king has the same mattress footprint as a standard king. The two pieces make it possible to use separate fitted sheets. If you are buying an adjustable setup, check the outside dimensions and compatibility of both bases before ordering.</p>
          <p className="mt-3">See more <Link to="/faq" className="underline">mattress size questions</Link>.</p>
        </section>
        <p className="border-t pt-4 text-sm text-muted-foreground">
          Size references include the <a className="underline" href="https://casper.com/pages/mattress-size-comparison-guide">Casper U.S. mattress size guide</a> and the <a className="underline" href="https://www.nestbedding.com/pages/mattress-size-guide">Nest Bedding size chart</a>. For an example of model variation, <a className="underline" href="https://www.serta.com/collections/shop-king-size-mattress">Serta lists a king at about 76 × 79.5 inches</a>.
          Read <Link to="/about" className="underline">how we present dimensions and room estimates</Link>.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default KingSizePage;

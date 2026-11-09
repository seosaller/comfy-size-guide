import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import TableOfContents from "@/components/TableOfContents";
import PageSeo from "@/components/PageSeo";
import { getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const url = "https://www.kingsizebeddimensions.com/twin-size-bed-dimensions";
const title = "Twin Bed Dimensions | 38 × 75 Inches";
const description = "A standard U.S. Twin mattress measures 38 × 75 inches (about 97 × 191 cm). Compare nearby sizes and check room, frame and sheet fit.";

const TwinSizePage = () => {
  const size = getMattressSizeById("twin")!;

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
      <PageSeo pageKey="twin" />
      <Header />
      <main className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm">
          <Link to="/" className="underline">Mattress size chart</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">Twin</span>
        </nav>
        <h1 className="font-serif text-3xl font-bold md:text-5xl">Twin Bed Dimensions</h1>
        <section id="quick-answer" aria-label="Quick answer" className="my-6 rounded-xl border bg-card p-5 md:p-7">
          <p className="text-lg">
            A standard U.S. twin mattress is <strong>{size.width} inches wide and {size.length} inches long</strong>,
            or about <strong>{size.widthCm} × {size.lengthCm} cm</strong>. A twin keeps the bed narrow, which can help in a small room with a desk or dresser.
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
          <p>In a 7-foot-wide room, a bare twin leaves 46 inches across the room. Putting one side against the wall keeps more space open on the other side, although it makes changing the sheets a little harder.</p>
          <p className="mt-3">Try the <Link to="/calculator" className="underline">bedroom fit calculator</Link>, then mark the frame footprint on your floor with painter’s tape. Open the doors and drawers to see how much space you can actually use.</p>
        </section>
        <section id="comparisons" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">Sizes to compare</h2>
          <p>Compare this mattress with a <Link to="/twin-xl-size-bed-dimensions" className="underline">Twin XL mattress</Link> or a <Link to="/full-size-bed-dimensions" className="underline">Full mattress</Link>. The <Link to="/compare" className="underline">side-by-side size tool</Link> shows the difference to scale.</p>
        </section>
        <section id="recommendation" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">What to check before buying</h2>
          <p>For a bunk, daybed or trundle, check the frame maker’s exact mattress size and thickness limits. A mattress labeled twin can vary slightly by model.</p>
          <p className="mt-3">Ask the seller for the packed dimensions too if the delivery route has a narrow stairway or a tight turn.</p>
        </section>
        <section id="faq" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">Common questions</h2>
          <h3 className="font-semibold">Will twin sheets fit a Twin XL?</h3>
          <p className="mt-2">A Twin XL is the same width and 5 inches longer. Choose a Twin XL fitted sheet so the corners can reach.</p>
          <h3 className="mt-5 font-semibold">Will a twin fit a trundle or daybed?</h3>
          <p className="mt-2">Match the actual mattress width and length to the space inside the frame. For a trundle, also check how much height is available when it slides under the main bed. Bedding or a topper can make the trundle harder to close.</p>
          <p className="mt-3">See more <Link to="/faq" className="underline">mattress size questions</Link>.</p>
        </section>
        <p className="border-t pt-4 text-sm text-muted-foreground">
          Size references include the <a className="underline" href="https://casper.com/pages/mattress-size-comparison-guide">Casper U.S. mattress size guide</a> and the <a className="underline" href="https://www.nestbedding.com/pages/mattress-size-guide">Nest Bedding size chart</a>.
          Read <Link to="/about" className="underline">how we present dimensions and room estimates</Link>.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default TwinSizePage;

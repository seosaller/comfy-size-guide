import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import TableOfContents from "@/components/TableOfContents";
import PageSeo from "@/components/PageSeo";
import { getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const url = "https://www.kingsizebeddimensions.com/full-size-bed-dimensions";
const title = "Full or Double Bed Dimensions | 54 × 75 Inches";
const description = "A standard U.S. Full or Double mattress measures 54 × 75 inches (about 137 × 191 cm). Compare nearby sizes and check room, frame and sheet fit.";

const FullSizePage = () => {
  const size = getMattressSizeById("full")!;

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
      <PageSeo pageKey="full" />
      <Header />
      <main className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm">
          <Link to="/" className="underline">Mattress size chart</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">Full or Double</span>
        </nav>
        <h1 className="font-serif text-3xl font-bold md:text-5xl">Full or Double Bed Dimensions</h1>
        <section id="quick-answer" aria-label="Quick answer" className="my-6 rounded-xl border bg-card p-5 md:p-7">
          <p className="text-lg">
            A standard U.S. full or double mattress is <strong>{size.width} inches wide and {size.length} inches long</strong>,
            or about <strong>{size.widthCm} × {size.lengthCm} cm</strong>. A full gives a solo sleeper 16 more inches of width than a twin and keeps the same length.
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
          <p>In a 10-foot-long room, a 75-inch full mattress leaves 45 inches beyond its length before adding the frame. Check that you can open the dresser and still get past it.</p>
          <p className="mt-3">Try the <Link to="/calculator" className="underline">bedroom fit calculator</Link>, then mark the frame footprint on your floor with painter’s tape. Open the doors and drawers to see how much space you can actually use.</p>
        </section>
        <section id="comparisons" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">Sizes to compare</h2>
          <p>Compare this mattress with a <Link to="/twin-size-bed-dimensions" className="underline">Twin mattress</Link> or a <Link to="/queen-size-bed-dimensions" className="underline">Queen mattress</Link>. The <Link to="/compare" className="underline">side-by-side size tool</Link> shows the difference to scale.</p>
        </section>
        <section id="recommendation" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">What to check before buying</h2>
          <p>Full and double usually mean the same U.S. size. Check the actual measurements on the product listing, especially when buying bedding for an older frame or a mattress labeled Full XL.</p>
          <p className="mt-3">Ask the seller for the packed dimensions too if the delivery route has a narrow stairway or a tight turn.</p>
        </section>
        <section id="faq" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">Common questions</h2>
          <h3 className="font-semibold">Can two adults share a full bed?</h3>
          <p className="mt-2">A full gives two adults about 27 inches each if they divide the width evenly. A queen adds 3 inches per person and 5 inches of length.</p>
          <h3 className="mt-5 font-semibold">How do you tell a full from a Full XL?</h3>
          <p className="mt-2">Measure from head to foot. A typical full is 75 inches long. Full XL is usually 80 inches long, so a standard full fitted sheet and a fixed full frame may come up short.</p>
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

export default FullSizePage;

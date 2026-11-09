import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BedVisual from "@/components/BedVisual";
import TableOfContents from "@/components/TableOfContents";
import PageSeo from "@/components/PageSeo";
import { getMattressSizeById } from "@/data/mattressSizes";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const url = "https://www.kingsizebeddimensions.com/california-king-size-bed-dimensions";
const title = "California King Bed Dimensions | 72 × 84 Inches";
const description = "A standard U.S. California King mattress measures 72 × 84 inches (about 183 × 213 cm). Compare nearby sizes and check room, frame and sheet fit.";

const CaliforniaKingSizePage = () => {
  const size = getMattressSizeById("california-king")!;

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
      <PageSeo pageKey="california-king" />
      <Header />
      <main className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm">
          <Link to="/" className="underline">Mattress size chart</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">California King</span>
        </nav>
        <h1 className="font-serif text-3xl font-bold md:text-5xl">California King Bed Dimensions</h1>
        <section id="quick-answer" aria-label="Quick answer" className="my-6 rounded-xl border bg-card p-5 md:p-7">
          <p className="text-lg">
            A standard U.S. california king mattress is <strong>{size.width} inches wide and {size.length} inches long</strong>,
            or about <strong>{size.widthCm} × {size.lengthCm} cm</strong>. A California king is 4 inches longer and 4 inches narrower than a standard king.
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
          <p>In a 12-foot-long room, the 84-inch mattress leaves 60 inches along its length before you add a headboard or any furniture. If a dresser faces the foot of the bed, measure how far the drawers open.</p>
          <p className="mt-3">Try the <Link to="/calculator" className="underline">bedroom fit calculator</Link>, then mark the frame footprint on your floor with painter’s tape. Open the doors and drawers to see how much space you can actually use.</p>
        </section>
        <section id="comparisons" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">Sizes to compare</h2>
          <p>Compare this mattress with a <Link to="/king-size-bed-dimensions" className="underline">King mattress</Link> or a <Link to="/queen-size-bed-dimensions" className="underline">Queen mattress</Link>. The <Link to="/compare" className="underline">side-by-side size tool</Link> shows the difference to scale.</p>
        </section>
        <section id="recommendation" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">What to check before buying</h2>
          <p>Look for California king on the frame and fitted sheet labels. A standard king fitted sheet is sized for a wider, shorter mattress. Check the pocket depth if you use a topper.</p>
          <p className="mt-3">Ask the seller for the packed dimensions too if the delivery route has a narrow stairway or a tight turn.</p>
        </section>
        <section id="faq" className="my-8">
          <h2 className="mb-3 font-serif text-2xl font-bold">Common questions</h2>
          <h3 className="font-semibold">Is a California king bigger than a king?</h3>
          <p className="mt-2">It is longer. A standard king has slightly more sleeping surface overall and gives each person 2 extra inches of width if the bed is split down the middle.</p>
          <h3 className="mt-5 font-semibold">Can you use a California king mattress on a standard king frame?</h3>
          <p className="mt-2">Check the frame’s inside dimensions. A California king is 4 inches narrower and 4 inches longer than a standard king. A frame designed for one size usually leaves a gap or comes up short with the other. A split California king also uses different halves from a split king.</p>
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

export default CaliforniaKingSizePage;

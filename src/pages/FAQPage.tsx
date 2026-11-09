import Header from "@/components/Header";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";

const faqs = [
  {
    question: "Are bed frame dimensions the same as mattress dimensions?",
    answer: "The mattress size tells you how much sleeping surface you have. The frame’s outside width and length tell you how much floor space it takes. Use the frame’s inside opening to check mattress fit and its outside measurements to plan the room.",
  },
  {
    question: "What fitted sheet depth do I need?",
    answer: "Measure from the bottom of the mattress to the top of any topper you leave on the bed. Compare that number with the maximum mattress depth on the fitted sheet label.",
  },
  {
    question: "How much wider is a king than a queen?",
    answer: "A U.S. king is 16 inches wider than a queen. Both are 80 inches long, so upgrading to a king mainly changes the space you need across the room.",
  },
  {
    question: "What's the difference between King and California King?",
    answer: "A standard King mattress is 76\" × 80\" (wider and shorter), while a California King is 72\" × 84\" (narrower and longer). California King is ideal for taller individuals or narrow bedrooms, while King provides more side-to-side space for couples.",
  },
  {
    question: "What size mattress fits in a 10x10 room?",
    answer: "In a 10-foot-wide room, a centered queen mattress leaves 30 inches on each side before you add the frame or furniture. A full leaves 33 inches on each side. Check doors, drawers and the actual frame footprint before you buy.",
  },
  {
    question: "What's the difference between Twin and Twin XL?",
    answer: "Twin and Twin XL have the same width (38\"), but Twin XL is 5 inches longer (80\" vs 75\"). Many dorms use Twin XL, so check with your housing office before buying sheets. Two Twin XL mattresses equal one King size mattress.",
  },
  {
    question: "Is Full the same as Double?",
    answer: "Yes! Full and Double are the same size (54\" × 75\"). The term 'Double' is more traditional, while 'Full' is more commonly used today. Both refer to a mattress that's 16 inches wider than a Twin.",
  },
  {
    question: "What size bed do I need for two adults?",
    answer: "A queen gives two adults about 30 inches of width each. A King (76\" × 80\") offers 38 inches per person, which is closer to the space of a Twin bed for each sleeper.",
  },
  {
    question: "How much clearance should I leave around my bed?",
    answer: "Try leaving at least 24 inches where you walk as a starting point. Test the layout with the actual frame footprint, and leave extra room where drawers open or where you need more space to move.",
  },
  {
    question: "Are mattress sizes the same worldwide?",
    answer: "No, mattress sizes vary by country. US sizes differ from UK, European, and Australian standards. Always check the exact dimensions when purchasing internationally.",
  },
  {
    question: "What size mattress is best for a guest room?",
    answer: "A Queen size is ideal for guest rooms as it can comfortably accommodate couples or single sleepers who want extra space. If space is limited, a Full size is a versatile alternative that still provides comfortable sleeping space for most guests.",
  },
  {
    question: "Can I use regular King sheets on a California King?",
    answer: "No, standard King and California King require different sheet sizes due to their different dimensions. California King sheets are narrower but longer. Using the wrong size will result in poor fit and discomfort.",
  },
];

const FAQPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/faq" />
        <title>Mattress Size FAQ | Dimensions, Room Fit and Sheets</title>
        <meta name="description" content="Get answers about king vs. California king, twin vs. Twin XL, bed fit in a 10 × 10 room and which fitted sheets to buy." />
        <link rel="alternate" hrefLang="en" href="https://www.kingsizebeddimensions.com/faq" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kingsizebeddimensions.com/faq" />
        <meta property="og:title" content="Mattress Size FAQ — Your Questions Answered" />
        <meta property="og:description" content="Get clear answers to common bed size questions — dimensions, room fit, sheet compatibility, and more." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/faq" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mattress Size FAQ" />
        <meta name="twitter:description" content="Answers to the most common bed size questions — Twin vs Twin XL, King vs Cal King, and more." />
        <meta name="twitter:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kingsizebeddimensions.com" },
              { "@type": "ListItem", position: 2, name: "FAQ", item: "https://www.kingsizebeddimensions.com/faq" },
            ],
          })}
        </script>
      </Helmet>
      <PageSeo pageKey="faq" />
      <Header />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about mattress sizes, room requirements, and choosing the right bed. For exact measurements, visit our{" "}
              <Link to="/" className="text-accent underline underline-offset-2 hover:text-accent/80">mattress size chart</Link>.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card rounded-xl border border-border px-6 data-[state=open]:shadow-medium transition-shadow"
                >
                  <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      <p className="mx-auto my-6 max-w-3xl px-4 text-muted-foreground">To put those measurements into practice, try the <Link to="/calculator" className="underline underline-offset-2">bedroom fit calculator</Link> or see the <Link to="/compare" className="underline underline-offset-2">side-by-side mattress comparison</Link>.</p>
      </main>

      <Footer />
    </div>
  );
};

export default FAQPage;

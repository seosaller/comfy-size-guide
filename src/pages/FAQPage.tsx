import Header from "@/components/Header";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";

const faqs = [
  {
    question: "What is the most popular mattress size?",
    answer: "Queen size (60\" × 80\") is the most popular mattress size in the United States. It offers a great balance of sleeping space for couples while fitting comfortably in most bedrooms. About 47% of mattress purchases are Queen size.",
  },
  {
    question: "What's the difference between King and California King?",
    answer: "A standard King mattress is 76\" × 80\" (wider and shorter), while a California King is 72\" × 84\" (narrower and longer). California King is ideal for taller individuals or narrow bedrooms, while King provides more side-to-side space for couples.",
  },
  {
    question: "What size mattress fits in a 10x10 room?",
    answer: "A 10×10 foot room (100 sq ft) can comfortably fit up to a Queen size mattress with adequate clearance for walking and furniture. A Full size would leave more room for additional furniture. A King mattress would technically fit but leave very limited walking space.",
  },
  {
    question: "What's the difference between Twin and Twin XL?",
    answer: "Twin and Twin XL have the same width (38\"), but Twin XL is 5 inches longer (80\" vs 75\"). Twin XL is the standard size for college dormitories and is better suited for taller teenagers or adults. Two Twin XL mattresses equal one King size mattress.",
  },
  {
    question: "Is Full the same as Double?",
    answer: "Yes! Full and Double are the same size (54\" × 75\"). The term 'Double' is more traditional, while 'Full' is more commonly used today. Both refer to a mattress that's 16 inches wider than a Twin.",
  },
  {
    question: "What size bed do I need for two adults?",
    answer: "For two adults, a Queen (60\" × 80\") is the minimum recommended size, providing 30 inches of width per person. A King (76\" × 80\") offers 38 inches per person, which is closer to the space of a Twin bed for each sleeper.",
  },
  {
    question: "How much clearance should I leave around my bed?",
    answer: "We recommend at least 24 inches (2 feet) of clearance on each side of the bed for comfortable walking. If you're placing nightstands, account for their width as well. At the foot of the bed, 24-36 inches is ideal for easy movement.",
  },
  {
    question: "Are mattress sizes the same worldwide?",
    answer: "No, mattress sizes vary by country. US sizes differ from UK, European, and Australian standards. For example, a UK King (60\" × 78\") is closer to a US Queen. Always check the exact dimensions when purchasing internationally.",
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
        <title>Mattress Size Questions Answered — Bed Dimensions FAQ (2026)</title>
        <meta name="description" content="Straight answers to the most searched bed size questions: King vs Cal King, Twin vs Twin XL, what fits a 10×10 room, do Full and Double mean the same thing, and more." />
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
      </main>

      <Footer />
    </div>
  );
};

export default FAQPage;

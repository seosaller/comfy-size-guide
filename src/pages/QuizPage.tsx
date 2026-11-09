import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { mattressSizes } from "@/data/mattressSizes";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, Check, Moon } from "lucide-react";
import { Helmet } from "react-helmet-async";
import PageSeo from "@/components/PageSeo";

interface Question {
  id: string;
  question: string;
  options: { value: string; label: string; description?: string }[];
}

const questions: Question[] = [
  {
    id: "sleepers",
    question: "Who will be sleeping on this mattress?",
    options: [
      { value: "single-child", label: "Single Child", description: "Under 12 years old" },
      { value: "single-teen", label: "Single Teen", description: "12-18 years old" },
      { value: "single-adult", label: "Single Adult", description: "One adult sleeper" },
      { value: "couple", label: "Couple", description: "Two adult sleepers" },
      { value: "family", label: "Family", description: "Adults with children or pets" },
    ],
  },
  {
    id: "height",
    question: "What's the height of the tallest sleeper?",
    options: [
      { value: "under-5-6", label: "Under 5'6\"", description: "168 cm or less" },
      { value: "5-6-to-6", label: "5'6\" - 6'0\"", description: "168 - 183 cm" },
      { value: "6-to-6-4", label: "6'0\" - 6'4\"", description: "183 - 193 cm" },
      { value: "over-6-4", label: "Over 6'4\"", description: "193 cm or more" },
    ],
  },
  {
    id: "room",
    question: "How would you describe your bedroom size?",
    options: [
      { value: "small", label: "Small", description: "Under 100 sq ft" },
      { value: "medium", label: "Medium", description: "100-150 sq ft" },
      { value: "large", label: "Large", description: "150-200 sq ft" },
      { value: "very-large", label: "Very Large", description: "Over 200 sq ft" },
    ],
  },
  {
    id: "budget",
    question: "What's your mattress budget priority?",
    options: [
      { value: "budget", label: "Budget-Friendly", description: "Smaller size, lower cost" },
      { value: "balanced", label: "Balanced", description: "Best value for comfort" },
      { value: "comfort", label: "Maximum Comfort", description: "Larger size, premium feel" },
    ],
  },
];

const QuizPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const getRecommendation = () => {
    const { sleepers, height, room, budget } = answers;

    // Scoring system
    let scores: Record<string, number> = {
      twin: 0,
      "twin-xl": 0,
      full: 0,
      queen: 0,
      king: 0,
      "california-king": 0,
    };

    // Sleepers scoring
    if (sleepers === "single-child") {
      scores.twin += 5;
      scores["twin-xl"] += 3;
    } else if (sleepers === "single-teen") {
      scores["twin-xl"] += 5;
      scores.full += 4;
    } else if (sleepers === "single-adult") {
      scores.full += 4;
      scores.queen += 5;
    } else if (sleepers === "couple") {
      scores.queen += 4;
      scores.king += 5;
      scores["california-king"] += 4;
    } else if (sleepers === "family") {
      scores.king += 5;
      scores["california-king"] += 4;
    }

    // Height scoring
    if (height === "over-6-4") {
      scores["twin-xl"] += 3;
      scores["california-king"] += 5;
      scores.king += 2;
    } else if (height === "6-to-6-4") {
      scores["twin-xl"] += 2;
      scores.queen += 2;
      scores.king += 3;
      scores["california-king"] += 4;
    }

    // Room scoring
    if (room === "small") {
      scores.twin += 4;
      scores["twin-xl"] += 4;
      scores.full += 2;
    } else if (room === "medium") {
      scores.full += 3;
      scores.queen += 4;
    } else if (room === "large") {
      scores.queen += 4;
      scores.king += 3;
    } else if (room === "very-large") {
      scores.king += 4;
      scores["california-king"] += 4;
    }

    // Budget scoring
    if (budget === "budget") {
      scores.twin += 3;
      scores["twin-xl"] += 2;
      scores.full += 2;
    } else if (budget === "comfort") {
      scores.king += 3;
      scores["california-king"] += 3;
      scores.queen += 2;
    }

    // Get top recommendations
    const sorted = Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3);

    return sorted.map(([id, score]) => ({
      size: mattressSizes.find((s) => s.id === id)!,
      score,
    }));
  };

  const currentQuestion = questions[currentStep];
  const recommendations = showResults ? getRecommendation() : [];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <link rel="canonical" href="https://www.kingsizebeddimensions.com/quiz" />
        <title>Mattress Size Quiz | Find a Size to Try</title>
        <meta name="description" content="Answer a few questions about your room and sleeping setup to narrow down which U.S. mattress sizes to compare." />
        <link rel="alternate" hrefLang="en" href="https://www.kingsizebeddimensions.com/quiz" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kingsizebeddimensions.com/quiz" />
        
        <meta property="og:title" content="Mattress Size Quiz — Personalized Recommendations" />
        <meta property="og:description" content="Answer 4 quick questions and get a personalized mattress size recommendation in under a minute." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kingsizebeddimensions.com/quiz" />
        <meta property="og:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />
        <meta property="og:site_name" content="King Size Bed Dimensions" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mattress Size Quiz — Find Your Perfect Bed" />
        <meta name="twitter:description" content="4 quick questions to find your ideal mattress size. Free instant results." />
        <meta name="twitter:image" content="https://www.kingsizebeddimensions.com/og-image.jpg" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://www.kingsizebeddimensions.com/quiz",
            url: "https://www.kingsizebeddimensions.com/quiz",
            name: "Mattress Size Quiz — Find Your Perfect Bed Size",
            description: "Answer four quick questions about who sleeps in the bed, height, room size, and budget — get a personalized mattress size recommendation in under a minute.",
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
            "@type": "Quiz",
            name: "What Mattress Size Do You Need?",
            description: "A 4-question interactive quiz that recommends the ideal mattress size based on sleeper count, height, room dimensions, and budget preferences.",
            about: {
              "@type": "Thing",
              name: "Mattress Size Selection",
            },
            educationalAlignment: {
              "@type": "AlignmentObject",
              alignmentType: "teaches",
              targetName: "Choosing the right mattress size for your needs",
            },
            hasPart: questions.map((q, i) => ({
              "@type": "Question",
              position: i + 1,
              name: q.question,
              answerCount: q.options.length,
              suggestedAnswer: q.options.map((opt) => ({
                "@type": "Answer",
                text: opt.label,
                ...(opt.description ? { description: opt.description } : {}),
              })),
            })),
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kingsizebeddimensions.com" },
              { "@type": "ListItem", position: 2, name: "Mattress Size Quiz", item: "https://www.kingsizebeddimensions.com/quiz" },
            ],
          })}
        </script>
      </Helmet>
      <PageSeo pageKey="quiz" />
      <Header />

      <main className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          {!showResults ? (
            <div className="max-w-2xl mx-auto">
              {/* Progress */}
              <div className="mb-8">
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                  <span>
                    Question {currentStep + 1} of {questions.length}
                  </span>
                  <span>{Math.round(((currentStep + 1) / questions.length) * 100)}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent transition-all duration-500"
                    style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 md:p-12">
                <h1 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-6 sm:mb-8 text-center">
                  Mattress Size Quiz
                </h1>
                <p className="mb-4 text-center text-muted-foreground">Use your sleeping setup and room size to narrow down the options.</p>
                <h2 className="mb-5 text-center font-serif text-xl font-semibold">{currentQuestion.question}</h2>

                <div className="space-y-4">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(currentQuestion.id, option.value)}
                      className={`w-full p-4 md:p-5 rounded-xl border-2 text-left transition-all duration-300 ${
                        answers[currentQuestion.id] === option.value
                          ? "border-accent bg-accent/10"
                          : "border-border hover:border-accent/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-semibold text-foreground">
                            {option.label}
                          </span>
                          {option.description && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {option.description}
                            </p>
                          )}
                        </div>
                        {answers[currentQuestion.id] === option.value && (
                          <Check className="w-5 h-5 text-accent" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8">
                  <Button
                    variant="ghost"
                    onClick={() => setCurrentStep((prev) => prev - 1)}
                    disabled={currentStep === 0}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>

                  {currentStep === questions.length - 1 ? (
                    <Button
                      variant="warm"
                      onClick={() => setShowResults(true)}
                      disabled={!answers[currentQuestion.id]}
                    >
                      See Results
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      onClick={() => setCurrentStep((prev) => prev + 1)}
                      disabled={!answers[currentQuestion.id]}
                    >
                      Next
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              {/* Results */}
              <div className="text-center mb-12">
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Moon className="w-10 h-10 text-accent" />
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Your Perfect Mattress Size
                </h1>
                <p className="text-lg text-muted-foreground">
                  Based on your answers, here are our top recommendations
                </p>
              </div>

              <div className="space-y-6">
                {recommendations.map((rec, index) => (
                  <div
                    key={rec.size.id}
                    className={`p-6 md:p-8 rounded-2xl border-2 ${
                      index === 0
                        ? "border-accent bg-accent/5 shadow-glow"
                        : "border-border bg-card"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-xl ${
                          index === 0
                            ? "bg-accent text-accent-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="font-serif text-2xl font-bold text-foreground">
                            {rec.size.name}
                          </h2>
                          {index === 0 && (
                            <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">
                              Best Match
                            </span>
                          )}
                        </div>
                        <p className="text-muted-foreground mb-4">
                          {rec.size.width}" × {rec.size.length}" ({rec.size.widthCm} × {rec.size.lengthCm} cm)
                        </p>
                        <p className="text-foreground mb-4">{rec.size.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {rec.size.bestFor.map((use) => (
                            <span
                              key={use}
                              className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                            >
                              {use}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-12">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowResults(false);
                    setCurrentStep(0);
                    setAnswers({});
                  }}
                >
                  Retake Quiz
                </Button>
              </div>
            </div>
          )}
        </div>
      <p className="mx-auto my-6 max-w-3xl px-4 text-muted-foreground">Use the quiz to make a shortlist. Check the result against the <Link to="/" className="underline underline-offset-2">U.S. mattress size chart</Link>, then use the <Link to="/calculator" className="underline underline-offset-2">bedroom fit calculator</Link> before buying a frame.</p>
      </main>

      <Footer />
    </div>
  );
};

export default QuizPage;

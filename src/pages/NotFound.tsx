import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Page Not Found | King Size Bed Dimensions</title>
      <meta name="robots" content="noindex,follow" />
    </Helmet>
    <Header />
    <main className="container mx-auto px-4 py-20 text-center">
      <h1 className="mb-4 text-4xl font-bold">Page not found</h1>
      <p className="mb-6">Looking for a bed size or checking how much room you need?</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/" className="underline">Mattress size chart</Link>
        <Link to="/calculator" className="underline">Bedroom fit calculator</Link>
      </div>
    </main>
    <Footer />
  </div>
);

export default NotFound;

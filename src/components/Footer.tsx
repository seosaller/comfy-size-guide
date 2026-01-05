import { Link } from "react-router-dom";
import { Moon, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    tools: [
      { name: "Size Chart", path: "/" },
      { name: "Compare Sizes", path: "/compare" },
      { name: "Room Calculator", path: "/calculator" },
      { name: "Size Quiz", path: "/quiz" },
    ],
    sizes: [
      { name: "Twin Size Dimensions", path: "/twin-size-bed-dimensions" },
      { name: "Twin XL Dimensions", path: "/twin-xl-size-bed-dimensions" },
      { name: "Full Size Dimensions", path: "/full-size-bed-dimensions" },
      { name: "Queen Size Dimensions", path: "/queen-size-bed-dimensions" },
      { name: "King Size Dimensions", path: "/king-size-bed-dimensions" },
      { name: "California King Dimensions", path: "/california-king-size-bed-dimensions" },
    ],
    resources: [
      { name: "How to Use", path: "/how-to-use" },
      { name: "FAQ", path: "/faq" },
      { name: "About Us", path: "/about" },
    ],
    legal: [
      { name: "Privacy Policy", path: "/privacy" },
      { name: "Terms of Service", path: "/terms" },
    ],
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center">
                <Moon className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-serif text-xl font-semibold">SleepSize</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Your ultimate guide to finding the perfect mattress size.
            </p>
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>hello@sleepsize.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Tools */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Tools</h4>
            <ul className="space-y-3">
              {footerLinks.tools.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Size Guides */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Size Guides</h4>
            <ul className="space-y-3">
              {footerLinks.sizes.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/60">
            © {currentYear} SleepSize. All rights reserved.
          </p>
          <p className="text-sm text-primary-foreground/60">
            Made with care for better sleep 🌙
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {["About Us", "Contact Us", "Careers", "Press"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Help
            </h4>
            <ul className="space-y-2">
              {["FAQs", "Terms of Use", "Privacy Policy", "Sitemap"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Experience */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Experience
            </h4>
            <ul className="space-y-2">
              {["Movies", "Events", "Plays", "Sports"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Connect With Us
            </h4>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="p-2 bg-muted rounded-lg text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={`Social link ${idx + 1}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="font-heading font-bold text-primary-foreground text-sm">B</span>
            </div>
            <span className="font-heading font-semibold text-foreground">
              Book<span className="text-primary">My</span>Show
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2024 BookMyShow Clone. Made with ❤️ for demonstration purposes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

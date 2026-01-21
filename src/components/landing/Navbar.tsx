import { useState, useEffect } from "react";
import { Menu, X, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#testimonials" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled ? "glass-strong py-3" : "py-5",
          isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        )}
      >
        <nav className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="relative">
              <Snowflake className="w-8 h-8 text-primary transition-transform duration-300 group-hover:rotate-45" />
              <div className="absolute inset-0 blur-lg bg-primary/30 animate-glow-pulse" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight">
              Cold<span className="text-primary">Vision</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                style={{ animationDelay: `${0.1 * index}s` }}
                className={cn(
                  "text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm font-medium relative group",
                  isVisible && "animate-fade-in"
                )}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <div
              style={{ animationDelay: "0.4s" }}
              className={cn(isVisible && "animate-fade-in opacity-0")}
            >
              <Button
                onClick={() => handleNavClick("#contact")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium glow-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                Get Started
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-x-0 top-[72px] z-40 md:hidden glass-strong transition-all duration-300",
          isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        )}
      >
        <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link, index) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              style={{ transitionDelay: isMobileMenuOpen ? `${0.05 * index}s` : "0s" }}
              className={cn(
                "text-left text-muted-foreground hover:text-foreground transition-all py-2 text-lg font-medium",
                isMobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              )}
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={() => handleNavClick("#contact")}
            className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 font-medium w-full"
          >
            Get Started
          </Button>
        </div>
      </div>
    </>
  );
}

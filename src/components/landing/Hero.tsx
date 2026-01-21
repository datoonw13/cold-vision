import { useEffect, useState } from "react";
import { ArrowRight, Zap, Clock, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial gradient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] animate-glow-pulse" style={{ animationDelay: "3s" }} />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Decorative lines */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 transition-all duration-700",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              AI-Powered Development Agency
            </span>
          </div>

          {/* Main Headline */}
          <h1
            className={cn(
              "font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight transition-all duration-700 delay-100",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Build Apps at the{" "}
            <span className="text-gradient-frost">Speed of Ice</span>
          </h1>

          {/* Subheadline */}
          <p
            className={cn(
              "mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-200",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            We leverage cutting-edge AI platforms to build stunning web and mobile applications.
            <span className="text-foreground font-medium"> Lightning fast delivery.</span>
            <span className="text-primary font-medium"> Budget-friendly.</span>
          </p>

          {/* Stats Row */}
          <div
            className={cn(
              "mt-10 flex flex-wrap items-center justify-center gap-8 transition-all duration-700 delay-300",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">10x</span> Faster Delivery
              </span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">70%</span> Lower Cost
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">AI</span> Powered
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div
            className={cn(
              "mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-[400ms]",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <Button
              size="lg"
              onClick={() => handleScrollTo("#contact")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 glow-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 group"
            >
              Start Your Project
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => handleScrollTo("#services")}
              className="border-border hover:border-primary/50 hover:bg-primary/5 font-medium px-8 transition-all duration-300"
            >
              Explore Services
            </Button>
          </div>

          {/* Trust Indicators */}
          <div
            className={cn(
              "mt-16 transition-all duration-700 delay-500",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">
              Trusted by innovative companies
            </p>
            <div className="flex items-center justify-center gap-8 opacity-40">
              {["TechCorp", "StartupX", "InnovateCo", "FutureLabs", "DigitalFirst"].map((company) => (
                <span key={company} className="font-display font-semibold text-sm text-muted-foreground">
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}

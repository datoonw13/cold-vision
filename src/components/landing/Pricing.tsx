import { useEffect, useRef, useState } from "react";
import { Check, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for MVPs and small projects",
    price: "$4,999",
    period: "starting at",
    features: [
      "Up to 5 pages/screens",
      "Basic AI integration",
      "Responsive design",
      "2-week delivery",
      "30 days support",
      "Source code included",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    description: "For growing businesses and startups",
    price: "$12,999",
    period: "starting at",
    features: [
      "Up to 15 pages/screens",
      "Advanced AI features",
      "Custom API integrations",
      "Admin dashboard",
      "4-week delivery",
      "90 days support",
      "Performance optimization",
      "Analytics integration",
    ],
    cta: "Start Project",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Full-scale custom solutions",
    price: "Custom",
    period: "tailored pricing",
    features: [
      "Unlimited complexity",
      "Custom AI solutions",
      "Multi-platform (web + mobile)",
      "Dedicated team",
      "Priority support",
      "SLA guarantees",
      "Security audit",
      "Ongoing maintenance",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section ref={sectionRef} id="pricing" className="relative py-24 md:py-32">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span
            className={cn(
              "inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4 transition-all duration-700",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Pricing
          </span>
          <h2
            className={cn(
              "font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight transition-all duration-700 delay-100",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Transparent{" "}
            <span className="text-gradient-frost">Pricing</span>
          </h2>
          <p
            className={cn(
              "mt-4 text-muted-foreground text-lg transition-all duration-700 delay-200",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Simple pricing that scales with your needs. No hidden fees, no surprises.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div
              key={plan.name}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
              className={cn(
                "relative rounded-2xl p-8 transition-all duration-500",
                plan.popular
                  ? "bg-gradient-to-b from-primary/10 to-card border-2 border-primary/30 scale-105 shadow-xl shadow-primary/10"
                  : "bg-card border border-border hover:border-primary/20",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                    <Zap className="w-3 h-3" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan header */}
              <div className="text-center mb-8">
                <h3 className="font-display text-xl font-semibold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-display text-4xl font-bold">{plan.price}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{plan.period}</p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                onClick={() => handleScrollTo("#contact")}
                className={cn(
                  "w-full font-semibold group",
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {plan.cta}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <p
          className={cn(
            "text-center text-sm text-muted-foreground mt-12 transition-all duration-700 delay-500",
            isVisible ? "opacity-100" : "opacity-0"
          )}
        >
          All plans include free consultation. Custom requirements? Let&apos;s talk.
        </p>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { Zap, Clock, Wallet, Users, Shield, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Clock,
    title: "10x Faster Delivery",
    description: "AI-powered development means we deliver projects in days, not months. Get to market before your competition.",
  },
  {
    icon: Wallet,
    title: "70% Lower Costs",
    description: "Our AI-enhanced workflow dramatically reduces development time and costs without sacrificing quality.",
  },
  {
    icon: Zap,
    title: "AI-Powered Development",
    description: "We leverage the latest AI platforms like Claude, GPT-4, and specialized coding assistants for maximum efficiency.",
  },
  {
    icon: Users,
    title: "Expert Human Oversight",
    description: "Senior developers review and refine every piece of code. AI accelerates, humans perfect.",
  },
  {
    icon: Shield,
    title: "Production Ready",
    description: "Secure, scalable, and maintainable code. We follow best practices for enterprise-grade applications.",
  },
  {
    icon: Sparkles,
    title: "Cutting-Edge Stack",
    description: "Modern technologies like React, Next.js, React Native, and cloud-native architectures for future-proof apps.",
  },
];

export function Features() {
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

  return (
    <section ref={sectionRef} id="features" className="relative py-24 md:py-32 bg-card/30">
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, hsl(var(--foreground)) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] translate-x-1/3 -translate-y-1/2" />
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
            Why Cold Vision
          </span>
          <h2
            className={cn(
              "font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight transition-all duration-700 delay-100",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            The Cold Edge{" "}
            <span className="text-gradient-frost">Advantage</span>
          </h2>
          <p
            className={cn(
              "mt-4 text-muted-foreground text-lg transition-all duration-700 delay-200",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            We combine the precision of AI with human expertise to deliver exceptional results at unprecedented speed.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              style={{ transitionDelay: `${300 + index * 80}ms` }}
              className={cn(
                "group relative p-6 rounded-xl border border-border/50 bg-background/50 hover:bg-background hover:border-primary/20 transition-all duration-500",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              )}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

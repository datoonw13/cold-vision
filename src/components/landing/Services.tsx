import { useEffect, useRef, useState } from "react";
import { Globe, Smartphone, Brain, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Globe,
    title: "Web Applications",
    description: "Full-stack web apps with modern frameworks. React, Next.js, and cutting-edge technologies for scalable solutions.",
    features: ["React & Next.js", "API Development", "Cloud Deployment"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications. iOS and Android apps that users love.",
    features: ["React Native", "iOS & Android", "App Store Ready"],
  },
  {
    icon: Brain,
    title: "AI Integration",
    description: "Seamlessly integrate AI capabilities into your products. ChatGPT, Claude, and custom AI solutions.",
    features: ["LLM Integration", "Custom AI Models", "Automation"],
  },
  {
    icon: Rocket,
    title: "Rapid Prototyping",
    description: "From idea to working prototype in days, not months. Validate concepts quickly with AI-powered development.",
    features: ["MVP in Days", "Iterate Fast", "Cost Effective"],
  },
];

export function Services() {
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
    <section ref={sectionRef} id="services" className="relative py-24 md:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] translate-x-1/3" />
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
            Our Services
          </span>
          <h2
            className={cn(
              "font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight transition-all duration-700 delay-100",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Everything You Need to{" "}
            <span className="text-gradient-frost">Launch Fast</span>
          </h2>
          <p
            className={cn(
              "mt-4 text-muted-foreground text-lg transition-all duration-700 delay-200",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            From concept to deployment, we handle every aspect of your digital product with AI-powered efficiency.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
              className={cn(
                "group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

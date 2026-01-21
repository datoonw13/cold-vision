import {
  Navbar,
  Hero,
  Services,
  Features,
  Pricing,
  Testimonials,
  CTA,
  Footer,
} from "@/components/landing";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Features />
        <Pricing />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

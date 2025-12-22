import { Header } from "@/components/Header";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { TechMarquee } from "@/components/TechMarquee";
import { Portfolio } from "@/components/Portfolio";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      {/* Hero Section */}
      <section id="home">
        <HeroGeometric
          badge="Available for Projects"
          title1="Sanzhar"
          title2="Ilichbekov"
          subtitle="Software Engineer crafting digital experiences across Game Development, Web Apps, SaaS, and AI/ML solutions."
        />
      </section>

      {/* Tech Marquee */}
      <TechMarquee />

      {/* Portfolio Section */}
      <Portfolio />

      {/* About Section */}
      <About />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;

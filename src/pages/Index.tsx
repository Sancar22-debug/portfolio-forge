import { Header } from "@/components/Header";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { TechMarquee } from "@/components/TechMarquee";
import { Portfolio } from "@/components/Portfolio";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { PixelCursorTrail } from "@/components/ui/pixel-trail";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PixelCursorTrail />
      <Header />
      
      {/* Hero Section */}
      <section id="home">
        <HeroGeometric
          title1="Sanzhar"
          title2="Ilichbekov"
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
    </div>
  );
};

export default Index;

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "@/components/Header";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { TechMarquee } from "@/components/TechMarquee";
import { Portfolio } from "@/components/Portfolio";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import RainingLettersIntro from "@/components/ui/raining-letters-intro";

const Index = () => {
  const [showIntro, setShowIntro] = useState(true);

  const handleEnter = () => {
    setShowIntro(false);
  };

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <RainingLettersIntro onEnter={handleEnter} />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="min-h-screen bg-background text-foreground scroll-smooth"
        initial={{ opacity: 0 }}
        animate={{ opacity: showIntro ? 0 : 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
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

        {/* Footer */}
        <Footer />
      </motion.div>
    </>
  );
};

export default Index;

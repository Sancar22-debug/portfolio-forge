import { motion } from "framer-motion";
import { SocialIcons } from "@/components/ui/social-icons";
import { DottedSurface } from "@/components/ui/dotted-surface";

export function Contact() {
  return (
    <section id="contact" className="relative min-h-[60vh] flex items-center justify-center py-24 overflow-hidden">
      <DottedSurface className="opacity-40" />
      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="section-label mb-4 block">4. Contact</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Let's <span className="text-gradient-accent">Connect</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Open to new projects and opportunities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SocialIcons />
        </motion.div>
      </div>
    </section>
  );
}

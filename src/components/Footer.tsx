import { motion } from "framer-motion";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <span className="text-primary font-bold font-display">S</span>
            </div>
            <span className="font-display font-semibold">Sanzhar Ilichbekov</span>
          </div>

          <p className="text-muted-foreground text-sm">
            © {currentYear} All rights reserved. Built with passion.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, MapPin, Phone } from "lucide-react";

const contactLinks = [
  {
    icon: <Mail size={24} />,
    label: "Email",
    value: "sancarilichbekov@gmail.com",
    href: "mailto:sancarilichbekov@gmail.com",
  },
  {
    icon: <Linkedin size={24} />,
    label: "LinkedIn",
    value: "Sanzhar Ilichbekov",
    href: "https://www.linkedin.com/in/sanzhar-ilichbekov-64340025b/",
  },
  {
    icon: <Github size={24} />,
    label: "GitHub",
    value: "Sancar22-debug",
    href: "https://github.com/Sancar22-debug",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/[0.03] via-transparent to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 block">4. Contact</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Let's <span className="text-gradient-accent">Connect</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="grid gap-4 md:gap-6">
            {contactLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="group card-elevated p-6 flex items-center gap-6 hover-lift"
              >
                <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {link.icon}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">{link.label}</p>
                  <p className="font-medium text-lg">{link.value}</p>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground">
                  →
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin size={16} />
              <span>Bishkek, Kyrgyzstan</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

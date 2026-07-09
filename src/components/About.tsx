import { motion } from "framer-motion";
import { Trophy, Code, GraduationCap, Briefcase, Languages, Heart, Gamepad2, MapPin, Image } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { OrbitalClock } from "@/components/ui/orbital-clock";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import kurultaiLogo from "@/assets/kurultai-logo.png";
import demoday from "@/assets/Gallery/Demoday1-517.webp";
import photo1 from "@/assets/Gallery/photo_5352747248166572288_y.webp";
import photo2 from "@/assets/Gallery/photo_5352747248166572289_y.webp";
import photo3 from "@/assets/Gallery/photo_5352747248166572290_y.webp";
import photo4 from "@/assets/Gallery/photo_5352747248166572292_y.webp";
import photo5 from "@/assets/Gallery/photo_5352747248166572307_y.webp";

// Simple gallery images array
const galleryImages = [demoday, photo1, photo2, photo3, photo4, photo5];

const skills = [
  "Python", "C#", "C++", "JavaScript", "TypeScript", "React",
  "PyTorch", "Pandas", "SQL", "Django", "FastAPI", "Git/GitHub",
  "Roblox Studio", "OpenCV", "NumPy", "Matplotlib"
];

const languages = [
  { name: "Kyrgyz", level: "Native" },
  { name: "Russian", level: "Fluent" },
  { name: "English", level: "Advanced C1" },
  { name: "Turkish", level: "Upper-Intermediate" },
];

const highlights = [
  "ICPC Top 30 Kyrgyzstan",
  "NASA Space Apps Hackathon Global Nominee",
  "Finalist Start Up Nation Kyrgyzstan — Top 50 from 400 Startups",
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold pb-2">
            About <span className="text-gradient-accent">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
            Hi! My name is Sanzhar and I am from Kyrgyzstan. I am a software engineering student who loves building games, websites, and solving problems with code. I enjoy learning new technologies and working on creative projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {/* Clock + Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <SpotlightCard
              className="h-full min-h-[200px] flex flex-col items-center justify-center py-8"
              spotlightColor="rgba(99, 102, 241, 0.15)"
            >
              <OrbitalClock />
              <div className="flex items-center gap-2 mt-4 text-muted-foreground text-sm">
                <MapPin size={14} />
                <span>Based in Bishkek</span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Current Project: EPOS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2"
          >
            <SpotlightCard
              className="h-full min-h-[200px]"
              spotlightColor="rgba(236, 72, 153, 0.15)"
            >
              <div className="flex items-center gap-3 mb-4">
                <img src={kurultaiLogo} alt="Kurultai" className="w-12 h-12 rounded-xl object-contain" />
                <div>
                  <h3 className="font-display font-semibold text-lg">Kurultai Startup</h3>
                  <p className="text-muted-foreground text-sm">Software Engineer • Current</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <Gamepad2 className="text-primary" size={18} />
                <span className="font-medium">EPOS Project</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                2D pixel game exploring Kyrgyz culture & history through interactive gameplay.
              </p>
            </SpotlightCard>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <SpotlightCard
              className="h-full min-h-[200px]"
              spotlightColor="rgba(250, 204, 21, 0.15)"
            >
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="text-primary" size={20} />
                <h3 className="font-display font-semibold">Highlights</h3>
              </div>
              <div className="space-y-2">
                {highlights.map((item) => (
                  <div key={item} className="px-3 py-2 rounded-lg bg-muted/50 text-sm leading-relaxed">
                    {item}
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <SpotlightCard className="min-h-[200px]" spotlightColor="rgba(34, 197, 94, 0.15)">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="text-primary" size={20} />
                <h3 className="font-display font-semibold">Education</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-medium">TSI AUCA</p>
                  <p className="text-muted-foreground text-xs">Software Eng • GPA 3.4</p>
                </div>
                <div>
                  <p className="font-medium">Carlisle High School, USA</p>
                  <p className="text-muted-foreground text-xs">GPA 3.65 • Honor Roll</p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <SpotlightCard className="min-h-[200px]" spotlightColor="rgba(168, 85, 247, 0.15)">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="text-primary" size={20} />
                <h3 className="font-display font-semibold">Experience</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-medium">Roblox Developer</p>
                  <p className="text-muted-foreground text-xs">200K+ visits • $250+</p>
                </div>
                <div>
                  <p className="font-medium">Tutor, Informatics</p>
                  <p className="text-muted-foreground text-xs">50+ students • TSI AUCA</p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="lg:col-span-2"
          >
            <SpotlightCard className="min-h-[200px]" spotlightColor="rgba(59, 130, 246, 0.15)">
              <div className="flex items-center gap-2 mb-4">
                <Code className="text-primary" size={20} />
                <h3 className="font-display font-semibold">Tech Stack</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-full text-sm bg-muted/30 text-foreground/80 hover:text-foreground hover:bg-muted/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <SpotlightCard className="min-h-[200px]" spotlightColor="rgba(14, 165, 233, 0.15)">
              <div className="flex items-center gap-2 mb-4">
                <Languages className="text-primary" size={20} />
                <h3 className="font-display font-semibold">Languages</h3>
              </div>
              <div className="space-y-3">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex justify-between items-center text-sm">
                    <span>{lang.name}</span>
                    <span className="text-muted-foreground text-xs">{lang.level}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="lg:col-span-3"
          >
            <SpotlightCard className="min-h-[200px]" spotlightColor="rgba(244, 63, 94, 0.15)">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="text-primary" size={20} />
                <h3 className="font-display font-semibold">Interests</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Cybersecurity", "Game Dev", "3D Modeling", "Startups", "Martial Arts", "Football", "Komuz"].map((interest) => (
                  <span key={interest} className="px-4 py-2 rounded-full glass text-sm hover:bg-muted/50 transition-colors">
                    {interest}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Image Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12"
        >
          <div className="flex items-center gap-2 mb-6">
            <Image className="text-primary" size={20} />
            <h3 className="font-display font-semibold text-lg">Gallery</h3>
          </div>
          <Carousel className="w-full">
            <CarouselContent className="-ml-4">
              {galleryImages.map((img, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="rounded-xl overflow-hidden border border-border/50 aspect-video">
                    <img
                      src={img}
                      alt={`Gallery ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}

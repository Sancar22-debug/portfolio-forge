import { motion } from "framer-motion";
import { Trophy, Code, GraduationCap, Briefcase, Award, Languages, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const skills = [
  "Python", "C#", "C++", "JavaScript", "TypeScript", "React.JS", "Next.JS",
  "Tailwind CSS", "PyTorch", "Pandas", "SQL", "Django", "FastAPI", "Git"
];

const languages = [
  { name: "Kyrgyz", level: "Native" },
  { name: "Russian", level: "Fluent" },
  { name: "English", level: "Advanced (IELTS 7)" },
  { name: "Turkish", level: "Upper-Intermediate" },
];

const achievements = [
  { title: "ICPC Kyrgyzstan", subtitle: "Top 30 Regional", year: "2024-25" },
  { title: "NASA Space Apps", subtitle: "Global Nominee", year: "2025" },
  { title: "Startup Nation", subtitle: "Top 50 / 400", year: "2025" },
  { title: "Google Certificates", subtitle: "IT Support & Automation", year: "2022-23" },
];

const interests = [
  "Cybersecurity", "Game Development", "3D Modeling", "Startups",
  "Martial Arts", "Football", "Komuz (National Instrument)"
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-label mb-4 block">3. About</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            My <span className="text-gradient-accent">Story</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Software engineering student passionate about building impactful digital solutions.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {/* Education Card - Spans 2 columns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 card-elevated p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <GraduationCap className="text-primary" size={20} />
              </div>
              <h3 className="font-display font-semibold text-lg">Education</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="font-medium">TSI AUCA, Bishkek</p>
                <p className="text-muted-foreground text-sm">Software Engineering • GPA: 3.4 • 2026</p>
              </div>
              <div>
                <p className="font-medium">Carlisle High School, USA</p>
                <p className="text-muted-foreground text-sm">Freshman Year • Honor Roll • 2022-23</p>
              </div>
            </div>
          </motion.div>

          {/* Experience Card - Spans 2 columns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 card-elevated p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Briefcase className="text-primary" size={20} />
              </div>
              <h3 className="font-display font-semibold text-lg">Experience</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="font-medium">Freelance Roblox Developer</p>
                <p className="text-muted-foreground text-sm">200K+ game visits • $250+ earned • 2020-24</p>
              </div>
              <div>
                <p className="font-medium">Tutor, Informatics</p>
                <p className="text-muted-foreground text-sm">Guided 50+ students at TSI AUCA • 2023-25</p>
              </div>
            </div>
          </motion.div>

          {/* Skills Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 card-elevated p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Code className="text-primary" size={20} />
              </div>
              <h3 className="font-display font-semibold text-lg">Tech Stack</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span
                  key={skill}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-medium",
                    i < 4 ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                  )}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Languages Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="card-elevated p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Languages className="text-primary" size={20} />
              </div>
              <h3 className="font-display font-semibold text-lg">Languages</h3>
            </div>
            <div className="space-y-2">
              {languages.map((lang) => (
                <div key={lang.name} className="flex justify-between text-sm">
                  <span>{lang.name}</span>
                  <span className="text-muted-foreground">{lang.level}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="card-elevated p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Trophy className="text-primary" size={20} />
              </div>
              <h3 className="font-display font-semibold text-lg">Highlights</h3>
            </div>
            <div className="space-y-3">
              {achievements.slice(0, 3).map((ach) => (
                <div key={ach.title} className="flex justify-between items-start text-sm">
                  <div>
                    <p className="font-medium">{ach.title}</p>
                    <p className="text-muted-foreground text-xs">{ach.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Interests Card - Full width on mobile, spans 4 on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="lg:col-span-4 card-elevated p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Heart className="text-primary" size={20} />
              </div>
              <h3 className="font-display font-semibold text-lg">Interests & Hobbies</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="px-4 py-2 rounded-full glass text-sm"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Gamepad2, Globe, Rocket, Brain } from "lucide-react";
import { cn } from "@/lib/utils";

type Category = "all" | "roblox" | "frontend" | "saas" | "ai";

interface Project {
  id: number;
  title: string;
  description: string;
  category: Category[];
  tags: string[];
  link?: string;
  github?: string;
  achievement?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Bazar.ai",
    description: "SaaS project providing smart accounting tools for traditional notebook users. Startup Nation Kyrgyzstan Top 50 finalist.",
    category: ["saas", "ai"],
    tags: ["SaaS", "AI", "Startup"],
    achievement: "Top 50 / 400 Startups",
  },
  {
    id: 2,
    title: "Image Insight Analyzer",
    description: "AI-powered image analysis tool using computer vision and machine learning for intelligent image processing.",
    category: ["ai"],
    tags: ["Computer Vision", "ML", "Python"],
  },
  {
    id: 3,
    title: "NASA Space Apps",
    description: "Global Nominee in NASA Space Apps Hackathon 2025, developing innovative space-related solutions.",
    category: ["frontend", "ai"],
    tags: ["Hackathon", "React", "Innovation"],
    achievement: "Global Nominee",
  },
  {
    id: 4,
    title: "Roblox Games Portfolio",
    description: "Designed and developed Roblox games with 200,000+ total visits, including maps and 3D models.",
    category: ["roblox"],
    tags: ["Roblox Studio", "Lua", "3D Modeling"],
    achievement: "200K+ Visits",
  },
  {
    id: 5,
    title: "Thebuildx Vibe Hackathon",
    description: "4th Place in game development hackathon, creating engaging gaming experiences.",
    category: ["roblox"],
    tags: ["Game Dev", "Unity", "C#"],
    achievement: "4th Place - $500",
  },
  {
    id: 6,
    title: "ICPC Regional Contest",
    description: "Top 30 in Kyrgyzstan ICPC Regional Contest, solving complex algorithmic problems.",
    category: ["ai"],
    tags: ["Algorithms", "C++", "Competition"],
    achievement: "Top 30 Kyrgyzstan",
  },
];

const categories: { value: Category; label: string; icon: React.ReactNode }[] = [
  { value: "all", label: "All", icon: <Globe size={16} /> },
  { value: "roblox", label: "Roblox", icon: <Gamepad2 size={16} /> },
  { value: "frontend", label: "Frontend", icon: <Globe size={16} /> },
  { value: "saas", label: "SaaS", icon: <Rocket size={16} /> },
  { value: "ai", label: "AI & CV", icon: <Brain size={16} /> },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="group card-elevated p-6 hover-lift"
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-display font-semibold">{project.title}</h3>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {project.github && (
            <a href={project.github} className="p-2 rounded-lg hover:bg-muted transition-colors">
              <Github size={18} />
            </a>
          )}
          {project.link && (
            <a href={project.link} className="p-2 rounded-lg hover:bg-muted transition-colors">
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      {project.achievement && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
          {project.achievement}
        </div>
      )}

      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredProjects = projects.filter(
    (project) => activeCategory === "all" || project.category.includes(activeCategory)
  );

  return (
    <section id="portfolio" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-label mb-4 block">2. Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Featured <span className="text-gradient-accent">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A collection of my work across game development, web applications, SaaS products, and AI/ML projects.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === cat.value
                  ? "bg-primary text-primary-foreground"
                  : "glass hover:bg-card/80 text-muted-foreground hover:text-foreground"
              )}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

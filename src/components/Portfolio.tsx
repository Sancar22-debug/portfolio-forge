import { useState } from "react";
import { motion } from "framer-motion";
import { Gamepad2, Globe, Rocket, Brain, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectCarousel } from "@/components/ui/project-carousel";

type Category = "roblox" | "frontend" | "saas" | "ai" | "datavis";

interface ProjectSlide {
  title: string;
  subtitle?: string;
  src: string;
  category: Category[];
}

const projectSlides: ProjectSlide[] = [
  {
    title: "Bazar.ai",
    subtitle: "Top 50 / 400 Startups • Kyrgyzstan",
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
    category: ["saas", "ai"],
  },
  {
    title: "EPOS Game",
    subtitle: "2D Pixel Game • Kyrgyz Culture & History",
    src: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop",
    category: ["roblox"],
  },
  {
    title: "NASA Space Apps",
    subtitle: "Global Nominee 2025",
    src: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&auto=format&fit=crop",
    category: ["frontend", "ai"],
  },
  {
    title: "Image Insight Analyzer",
    subtitle: "Computer Vision • ML Pipeline",
    src: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&auto=format&fit=crop",
    category: ["ai", "datavis"],
  },
  {
    title: "Roblox Games",
    subtitle: "200K+ Total Visits",
    src: "https://images.unsplash.com/photo-1493711662062-fa541f7f32c2?w=800&auto=format&fit=crop",
    category: ["roblox"],
  },
  {
    title: "ICPC Regional",
    subtitle: "Top 30 Kyrgyzstan • Algorithms",
    src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&auto=format&fit=crop",
    category: ["ai"],
  },
  {
    title: "Data Visualization",
    subtitle: "Pandas • Matplotlib • Insights",
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
    category: ["datavis", "ai"],
  },
];

const categories: { value: Category; label: string; icon: React.ReactNode }[] = [
  { value: "roblox", label: "Roblox", icon: <Gamepad2 size={16} /> },
  { value: "frontend", label: "Frontend", icon: <Globe size={16} /> },
  { value: "saas", label: "SaaS", icon: <Rocket size={16} /> },
  { value: "ai", label: "AI & ML", icon: <Brain size={16} /> },
  { value: "datavis", label: "Data Viz", icon: <BarChart3 size={16} /> },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const filteredSlides = activeCategory
    ? projectSlides.filter((slide) => slide.category.includes(activeCategory))
    : projectSlides;

  const carouselSlides = filteredSlides.map((slide) => ({
    title: slide.title,
    subtitle: slide.subtitle,
    src: slide.src,
  }));

  return (
    <section id="portfolio" className="py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center"
        >
          <span className="section-label mb-4 block">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Featured <span className="text-gradient-accent">Projects</span>
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(activeCategory === cat.value ? null : cat.value)}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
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

        {/* Project Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <ProjectCarousel slides={carouselSlides} />
        </motion.div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { Gamepad2, Rocket, Brain, Monitor, Github, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectCarousel } from "@/components/ui/project-carousel";
import { MediaLightbox, useLightbox, type MediaItem } from "@/components/ui/media-lightbox";

// Roblox work images
import rbx1 from "@/assets/rbx work/1.webp";
import rbx2 from "@/assets/rbx work/2.webp";
import rbx3 from "@/assets/rbx work/3.webp";
import rbx4 from "@/assets/rbx work/4.webp";
import rbx5 from "@/assets/rbx work/5.webp";
import rbx6 from "@/assets/rbx work/6.webp";
import rbx7 from "@/assets/rbx work/7.webp";
import rbx8 from "@/assets/rbx work/8.webp";
import rbx9 from "@/assets/rbx work/9.webp";
import rbx10 from "@/assets/rbx work/10.webp";
import rbx11 from "@/assets/rbx work/11.webp";
import rbx12 from "@/assets/rbx work/12.webp";
import rbx13 from "@/assets/rbx work/13.webp";
import rbxVideo from "@/assets/rbx work/9dDLNB8UBTXPEjr9wEik5g.mp4";

import frontendImg1 from "@/assets/frontend work/Screenshot 2025-12-23 213135.webp";
import frontendImg2 from "@/assets/frontend work/Screenshot 2025-12-23 213154.webp";
import frontendImg3 from "@/assets/frontend work/Screenshot 2025-12-23 213214.webp";
import frontendVideo from "@/assets/frontend work/video.mp4";

import bazaraiVideo from "@/assets/Videos/Bazarai.mp4";
import eposVideo from "@/assets/Videos/EPOS_Video.mp4";
import exoplanetVideo from "@/assets/Videos/exoplanet.mp4";
import imageinsightVideo from "@/assets/Videos/imageinsight.mp4";
import robloxCVVideo from "@/assets/Videos/robloxCV.mp4";
import securityCVVideo from "@/assets/Videos/securityCV.mp4";
import violenceCVVideo from "@/assets/Videos/violenceCV.mp4";
import EposuniVid from "@/assets/Videos/EPOSUnity.mp4";

// Commercial work screenshots
import delegationImg from "@/assets/commercial work/delegation.webp";
import dominantImg from "@/assets/commercial work/dominant.webp";
import artskyImg from "@/assets/commercial work/artsky.webp";

type Category = "roblox" | "frontend" | "saas" | "ai" | "commercial";

interface ProjectSlide {
  title: string;
  subtitle?: string;
  description?: string;
  src: string;
  category: Category[];
  type?: "image" | "video";
  fit?: "cover" | "contain";
  websiteUrl?: string;
  githubUrl?: string;
}

const projectSlides: ProjectSlide[] = [
  // AI & ML Projects (most technically impressive)
  {
    title: "Violence Detection",
    subtitle: "AI Violence Detection System",
    src: violenceCVVideo,
    category: ["ai"],
    type: "video",
    githubUrl: "https://github.com/Sancar22-debug/Violence_Detection_CV",
  },
  {
    title: "Security CV",
    subtitle: "Security Camera Computer Vision",
    src: securityCVVideo,
    category: ["ai"],
    type: "video",
    githubUrl: "https://github.com/Sancar22-debug/Security_system_CV",
  },
  {
    title: "Roblox CV",
    subtitle: "Computer Vision integrated on Roblox",
    src: robloxCVVideo,
    category: ["ai", "roblox"],
    type: "video",
    githubUrl: "https://github.com/Sancar22-debug/Roblox_CV-School-Project",
  },
  {
    title: "Image Insight Analyzer",
    subtitle: "AI image analysis tool",
    src: imageinsightVideo,
    category: ["ai"],
    type: "video",
    githubUrl: "https://github.com/Sancar22-debug/image_insight_analyzer",
  },
  {
    title: "Exoplanet Classifier ML",
    subtitle: "NASA Space Apps - ML exoplanet detection",
    src: exoplanetVideo,
    category: ["ai"],
    type: "video",
    githubUrl: "https://github.com/Sancar22-debug/nasa-spaceapps-exoplanet",
  },
  {
    title: "Bazar.AI",
    subtitle: "AI-Powered smart notebook for salespeople",
    src: bazaraiVideo,
    category: ["saas"],
    type: "video",
    githubUrl: "https://github.com/Sancar22-debug/Bazar.AI",
  },

  // Commercial Projects
  {
    title: "Delegation.kg",
    subtitle: "Official Kyrgyzstan Delegation Website",
    src: delegationImg,
    websiteUrl: "https://www.delegation.kg/",
    category: ["commercial"],
    type: "image",
    fit: "cover",
  },
  {
    title: "Dominant.kg",
    subtitle: "Commercial website for Dominant.kg",
    src: dominantImg,
    websiteUrl: "https://dominant.kg/",
    category: ["commercial"],
    type: "image",
    fit: "cover",
  },
  {
    title: "Artsky.kg",
    subtitle: "Commercial website for Artsky.kg",
    src: artskyImg,
    websiteUrl: "https://artsky.kg/",
    category: ["commercial"],
    type: "image",
    fit: "cover",
  },

  // SaaS & Product Projects
  {
    title: "EPOS",
    subtitle: "Kurultai EPOS project frontend website",
    src: eposVideo,
    category: ["frontend"],
    type: "video",
    githubUrl: "https://github.com/Sancar22-debug/EPOS_by_kurultai",
  },
  {
    title: "EPOS Game",
    subtitle: "EPOS Game made by Unity",
    src: EposuniVid,
    category: ["saas"],
    type: "video",
  },

  // Roblox Projects
  {
    title: "Modern Building",
    subtitle: "Futuristic Building Architecture",
    src: rbx1,
    category: ["roblox"],
  },
  {
    title: "Sci-Fi Tunnel Building",
    subtitle: "Building Architecture",
    src: rbx3,
    category: ["roblox"],
  },
  {
    title: "Building",
    subtitle: "Building Architecture",
    src: rbx2,
    category: ["roblox"],
  },
  {
    title: "Environmental",
    subtitle: "Environmental Designing",
    src: rbx4,
    category: ["roblox"],
  },
  {
    title: "Environmental",
    subtitle: "Environmental Designing",
    src: rbx5,
    category: ["roblox"],
  },
  {
    title: "Building",
    subtitle: "Stud Building Architecture",
    src: rbx6,
    category: ["roblox"],
  },
  {
    title: "Building",
    subtitle: "Stud Building Architecture",
    src: rbx7,
    category: ["roblox"],
  },
  {
    title: "Building",
    subtitle: "Stud Building Architecture",
    src: rbx8,
    category: ["roblox"],
  },
  {
    title: "Building",
    subtitle: "Low Poly Building",
    src: rbx9,
    category: ["roblox"],
  },
  {
    title: "Building",
    subtitle: "Low Poly Building",
    src: rbx10,
    category: ["roblox"],
  },
  {
    title: "Building",
    subtitle: "Low Poly Building Lobby",
    src: rbx11,
    category: ["roblox"],
  },
  {
    title: "Environment",
    subtitle: "Low Poly Building Environment",
    src: rbx13,
    category: ["roblox"],
  },
  {
    title: "Zombie System",
    subtitle: "Modified Zombie System With Customized Zombies",
    src: rbxVideo,
    category: ["roblox"],
    type: "video",
  },

  // Frontend Design Work
  {
    title: "Copy Design",
    src: frontendImg1,
    category: ["frontend"]
  },
  {
    title: "Copy Design",
    src: frontendImg2,
    category: ["frontend"]
  },
  {
    title: "Copy Design VS main",
    src: frontendImg3,
    category: ["frontend"]
  },
  {
    title: "Copy Design",
    src: frontendVideo,
    category: ["frontend"],
    type: "video"
  },
];


const categories: { value: Category; label: string; icon: React.ReactNode }[] = [
  { value: "ai", label: "AI & ML", icon: <Brain size={16} /> },
  { value: "commercial", label: "Commercial", icon: <Building2 size={16} /> },
  { value: "saas", label: "SaaS", icon: <Rocket size={16} /> },
  { value: "roblox", label: "Roblox", icon: <Gamepad2 size={16} /> },
  { value: "frontend", label: "Frontend", icon: <Monitor size={16} /> },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category | null>("ai");

  const filteredSlides = activeCategory
    ? projectSlides.filter((slide) => slide.category.includes(activeCategory))
    : projectSlides;

  // Convert to MediaItem for lightbox
  const mediaItems: MediaItem[] = filteredSlides.map((slide) => ({
    title: slide.title,
    description: slide.subtitle || slide.description,
    src: slide.src,
    type: slide.type,
    fit: slide.fit,
    websiteUrl: slide.websiteUrl,
    githubUrl: slide.githubUrl,
  }));

  const { isOpen, currentIndex, openLightbox, closeLightbox, navigateTo } = useLightbox(mediaItems);

  const handleSlideClick = (index: number) => {
    const slide = filteredSlides[index];

    if (activeCategory === "commercial" && slide?.websiteUrl) {
      window.open(slide.websiteUrl, "_blank", "noopener,noreferrer");
      return;
    }

    openLightbox(index);
  };

  const carouselSlides = filteredSlides.map((slide) => ({
    title: slide.title,
    subtitle: slide.subtitle,
    src: slide.src,
    type: slide.type,
    fit: slide.fit,
    websiteUrl: slide.websiteUrl,
    githubUrl: slide.githubUrl,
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
          className="flex justify-center mb-12 overflow-x-auto scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0"
        >
          <div className="flex gap-2 min-w-max">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-4 py-2.5 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-medium transition-all duration-300 whitespace-nowrap",
                  activeCategory === cat.value
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "glass hover:bg-card/80 text-muted-foreground hover:text-foreground"
                )}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project Carousel */}
        <motion.div
          key={activeCategory} // Reset animation on category change
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          {carouselSlides.length > 0 ? (
            <ProjectCarousel slides={carouselSlides} onSlideClick={handleSlideClick} />
          ) : (
            <div className="h-[400px] flex items-center justify-center text-muted-foreground">
              No projects in this category yet.
            </div>
          )}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <MediaLightbox
        items={mediaItems}
        currentIndex={currentIndex}
        isOpen={isOpen}
        onClose={closeLightbox}
        onNavigate={navigateTo}
      />
    </section>
  );
}

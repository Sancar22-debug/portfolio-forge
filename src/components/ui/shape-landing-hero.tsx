"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TypewriterEffect } from "./typewriter-effect";
import { BlurFade } from "./blur-fade";
import profilePhoto from "@/assets/profile-photo.png";

function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  gradient = "from-white/[0.08]",
}: {
  className?: string;
  delay?: number;
  width?: number;
  height?: number;
  rotate?: number;
  gradient?: string;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -150,
        rotate: rotate - 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: rotate,
      }}
      transition={{
        duration: 2.4,
        delay,
        ease: [0.23, 0.86, 0.39, 0.96],
        opacity: { duration: 1.2 },
      }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          width,
          height,
        }}
        className="relative"
      >
        <div
          className={cn(
            "absolute inset-0 rounded-full",
            "bg-gradient-to-r to-transparent",
            gradient,
            "backdrop-blur-[2px] border-2 border-white/[0.15]",
            "shadow-[0_8px_32px_0_rgba(255,255,255,0.1)]",
            "after:absolute after:inset-0 after:rounded-full",
            "after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]"
          )}
        />
      </motion.div>
    </motion.div>
  );
}

const roles = [
  "Student",
  "Data Science",
  "AI/ML Enthusiast",
  "Web Development",
  "Game Development",
];

function HeroGeometric({
  title1 = "Sanzhar",
  title2 = "Ilichbekov",
}: {
  title1?: string;
  title2?: string;
}) {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-cyan-500/[0.03] blur-3xl" />

      <div className="absolute inset-0 overflow-hidden">
        <ElegantShape
          delay={0.3}
          width={600}
          height={140}
          rotate={12}
          gradient="from-cyan-500/[0.12]"
          className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
        />

        <ElegantShape
          delay={0.5}
          width={500}
          height={120}
          rotate={-15}
          gradient="from-teal-500/[0.12]"
          className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]"
        />

        <ElegantShape
          delay={0.4}
          width={300}
          height={80}
          rotate={-8}
          gradient="from-cyan-400/[0.12]"
          className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
        />

        <ElegantShape
          delay={0.6}
          width={200}
          height={60}
          rotate={20}
          gradient="from-teal-400/[0.12]"
          className="right-[15%] md:right-[20%] top-[10%] md:top-[15%]"
        />

        <ElegantShape
          delay={0.7}
          width={150}
          height={40}
          rotate={-25}
          gradient="from-cyan-300/[0.10]"
          className="left-[20%] md:left-[25%] top-[5%] md:top-[10%]"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="max-w-5xl flex flex-col md:flex-row items-center gap-8 md:gap-16 md:ml-8 lg:ml-16">
          <div className="flex-1 text-left">
            <BlurFade delay={0.3} inView>
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold mb-4 tracking-tight font-display">
                <span className="bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/80">
                  {title1}
                </span>
                <br />
                <span className="text-gradient-accent">
                  {title2}
                </span>
              </h1>
            </BlurFade>

            <BlurFade delay={0.5} inView>
              <div className="text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-8 font-light">
                <TypewriterEffect words={roles} />
              </div>
            </BlurFade>

            <BlurFade delay={0.7} inView>
              <div className="flex flex-wrap gap-4 justify-start">
                <a
                  href="#portfolio"
                  className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  className="px-8 py-4 rounded-full glass hover:bg-card/80 transition-colors font-medium"
                >
                  Get in Touch
                </a>
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={0.4} inView>
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 flex-shrink-0">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-cyan-500/20 blur-2xl" />
              <img
                src={profilePhoto}
                alt="Sanzhar Ilichbekov"
                className="relative w-full h-full object-cover rounded-2xl border border-border/30 shadow-xl"
              />
            </div>
          </BlurFade>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80 pointer-events-none" />
    </div>
  );
}

export { HeroGeometric };

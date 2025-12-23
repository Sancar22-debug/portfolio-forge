// Tech Imports
import python from "@/assets/techworkedwith/Python-logo-notext.svg.png";
import csharp from "@/assets/techworkedwith/csharp-logo-265a149e.svg";
import cplus from "@/assets/techworkedwith/ISO_C++_Logo.svg";
import js from "@/assets/techworkedwith/img_javascript_480.jpg";
import html from "@/assets/techworkedwith/HTML5_logo_and_wordmark.svg.png";
import css from "@/assets/techworkedwith/Official_CSS_Logo.svg.png";
import git from "@/assets/techworkedwith/18133.png";
import github from "@/assets/techworkedwith/unnamed.png";
import react from "@/assets/techworkedwith/React-icon.svg.png";
import nextjs from "@/assets/techworkedwith/nextjs-icon-dark-background.png";
import tailwind from "@/assets/techworkedwith/free-tailwind-icon@2x.png";
import roblox from "@/assets/techworkedwith/Roblox_Studio_logo_-_2022.svg.png";
import unity from "@/assets/techworkedwith/images.png";
import excel from "@/assets/techworkedwith/Microsoft_Office_Excel_(2019–2025).svg.png";
import powerbi from "@/assets/techworkedwith/New_Power_BI_Logo.svg.png";
import pytorch from "@/assets/techworkedwith/PyTorch_logo_icon.svg.png";
import matplotlib from "@/assets/techworkedwith/sphx_glr_logos2_003.webp";
import numpy from "@/assets/techworkedwith/numpy-tutorial.svg";
import pandas from "@/assets/techworkedwith/pandas-icon-logo-png_seeklogo-483545.png";
import seaborn from "@/assets/techworkedwith/92254613-279c8000-ee9f-11ea-9b73-5622a7d95f3f.png";
import sklearn from "@/assets/techworkedwith/Scikit_learn_logo_small.svg.png";
import sql from "@/assets/techworkedwith/SQL.png";
import django from "@/assets/techworkedwith/django.svg";
import flask from "@/assets/techworkedwith/198-1983860_serving-raspberry-pi-with-flask-django-vs-flask.png";
import fastapi from "@/assets/techworkedwith/fastapi.svg";
import firebase from "@/assets/techworkedwith/68747470733a2f2f66697265626173652e676f6f676c652e636f6d2f646f776e6c6f6164732f6272616e642d67756964656c696e65732f5356472f6c6f676f2d6c6f676f6d61726b2e737667.svg";
import vercel from "@/assets/techworkedwith/v0.png";
import render from "@/assets/techworkedwith/Render-Logo.jpg";

import { Marquee } from "@/components/ui/marquee";

const techStack = [
  { name: "Python", icon: python },
  { name: "C#", icon: csharp },
  { name: "C++", icon: cplus },
  { name: "JavaScript", icon: js },
  { name: "HTML5", icon: html },
  { name: "CSS3", icon: css },
  { name: "Git", icon: git },
  { name: "React.JS", icon: react },
  { name: "Next.JS", icon: nextjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Roblox Studio", icon: roblox },
  { name: "Unity", icon: unity },
  { name: "Excel", icon: excel },
  { name: "PowerBI", icon: powerbi },
  { name: "PyTorch", icon: pytorch },
  { name: "Matplotlib", icon: matplotlib },
  { name: "NumPy", icon: numpy },
  { name: "Pandas", icon: pandas },
  { name: "Seaborn", icon: seaborn },
  { name: "Scikit Learn", icon: sklearn },
  { name: "SQL", icon: sql },
  { name: "Django", icon: django },
  { name: "Flask", icon: flask },
  { name: "FastAPI", icon: fastapi },
  { name: "GitHub", icon: github },
  { name: "Firebase", icon: firebase },
  { name: "Vercel", icon: vercel },
  { name: "Render", icon: render },
];

export function TechMarquee() {
  return (
    <div className="pt-4 pb-20 border-y border-white/5 bg-black/20 backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6 mb-12">
        <p className="text-center text-muted-foreground text-xs uppercase tracking-[0.2em] font-medium">Technologies I Worked With</p>
      </div>

      <div className="flex justify-center w-full">
        <Marquee speed={80} className="w-full">
          {techStack.map((tech, index) => (
            <div
              key={index}
              className="relative h-14 w-28 mx-6 flex items-center justify-center transition-transform duration-300"
            >
              <img
                src={tech.icon}
                alt={tech.name}
                className="h-full w-full object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

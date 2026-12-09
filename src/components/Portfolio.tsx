
import { useState } from "react";
import { Maximize2 } from "lucide-react";

/* ================= IMAGES ================= */

import gtr911 from "@/assets/portfolio/911 GTR Precision.webp";
import blackFriday from "@/assets/portfolio/Black Friday Luxury Deals.webp";
import burgerBlast from "@/assets/portfolio/Burger Blast Campaign.webp";
import colaBrand from "@/assets/portfolio/Cola Brand – Power & Competition Campaign.webp";
import darkFantasy from "@/assets/portfolio/Dark Fantasy Character Concept.webp";
import energyAd from "@/assets/portfolio/Energy Drink Advertising Concept.webp";
import energyMotion from "@/assets/portfolio/Energy In Motio.webp";
import epicFantasy from "@/assets/portfolio/Epic Fantasy Illustration.webp";
import f1Victory from "@/assets/portfolio/F1 Victory Visual.webp";
import iconicDrop from "@/assets/portfolio/Iconic Drop – Limited Edition.webp";
import kinjiClass from "@/assets/portfolio/Kinji Class – Luxury Motion.webp";
import palestine from "@/assets/portfolio/Palestine Lemon Soda Social Campaign.webp";
import personalBrand from "@/assets/portfolio/Personal Brand – Artistic Touches.webp";
import sushi from "@/assets/portfolio/Premium Sushi Experience.webp";
import ramen from "@/assets/portfolio/Ramen Rush Menu.webp";
import redbullElectric from "@/assets/portfolio/Red Bull Electric Power Visual.webp";
import redbullNeon from "@/assets/portfolio/Red Bull Neon Energy Concept.webp";
import roaster from "@/assets/portfolio/Roaster Order Now.webp";
import sauvage from "@/assets/portfolio/Sauvage Noir.webp";
import supra from "@/assets/portfolio/Supra Velocity.webp";
import theyDontCare from "@/assets/portfolio/They Don’t Care About U.webp";
import timeless from "@/assets/portfolio/Timeless Precisio.webp";
import unleash from "@/assets/portfolio/Unleash The Beas.webp";
import upgrade from "@/assets/portfolio/Upgrade Your Styl.webp";
import urban from "@/assets/portfolio/Urban .webp";

/* ================= DATA ================= */

type Project = {
  title: string;
  category: string;
  image: string;
};

const projects: Project[] = [
  { title: "911 GTR Precision", category: "Automotive", image: gtr911 },
  { title: "Black Friday Luxury Deals", category: "E-Commerce", image: blackFriday },
  { title: "Burger Blast Campaign", category: "Food Advertising", image: burgerBlast },
  { title: "Cola Brand Campaign", category: "Branding", image: colaBrand },
  { title: "Dark Fantasy Character", category: "Concept Art", image: darkFantasy },
  { title: "Energy Drink Advertising", category: "Advertising", image: energyAd },
  { title: "Energy In Motion", category: "Motion Visual", image: energyMotion },
  { title: "Epic Fantasy Illustration", category: "Illustration", image: epicFantasy },
  { title: "F1 Victory Visual", category: "Sports Visual", image: f1Victory },
  { title: "Iconic Drop Limited Edition", category: "Luxury Branding", image: iconicDrop },
  { title: "Kinji Class Luxury Motion", category: "Luxury Motion", image: kinjiClass },
  { title: "Palestine Lemon Soda", category: "Social Campaign", image: palestine },
  { title: "Personal Brand Touches", category: "Personal Branding", image: personalBrand },
  { title: "Premium Sushi Experience", category: "Food Branding", image: sushi },
  { title: "Ramen Rush Menu", category: "Menu Design", image: ramen },
  { title: "Red Bull Electric Power", category: "Energy Visual", image: redbullElectric },
  { title: "Red Bull Neon Energy", category: "Brand Concept", image: redbullNeon },
  { title: "Roaster Order Now", category: "Food Advertising", image: roaster },
  { title: "Sauvage Noir", category: "Luxury Visual", image: sauvage },
  { title: "Supra Velocity", category: "Automotive", image: supra },
  { title: "They Don’t Care About U", category: "Awareness", image: theyDontCare },
  { title: "Timeless Precision", category: "Luxury Design", image: timeless },
  { title: "Unleash The Beast", category: "Energy Campaign", image: unleash },
  { title: "Upgrade Your Style", category: "Product Advertising", image: upgrade },
  { title: "Urban Streetwear", category: "Fashion", image: urban },
];

export function Portfolio() {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [cat, setCat] = useState("All");
  const groups: Record<string, string[]> = {
    All: [],
    Food: ["Food Advertising", "Food Branding", "Menu Design"],
    Automotive: ["Automotive", "Sports Visual"],
    Luxury: ["Luxury Branding", "Luxury Motion", "Luxury Visual", "Luxury Design", "Fashion", "Product Advertising"],
    Energy: ["Energy Visual", "Brand Concept", "Advertising", "Motion Visual", "Energy Campaign", "Branding"],
    Illustration: ["Concept Art", "Illustration"],
  };
  const shown = cat === "All" ? projects : projects.filter((p) => groups[cat].includes(p.category));
  return (
    <>
      <section id="portfolio" className="py-16 md:py-24 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <div className="mb-10 text-center">
            <span className="text-primary text-xs tracking-[0.3em] uppercase font-bold">Selected Projects</span>
            <h2 className="text-3xl md:text-6xl font-display font-bold mt-4 tracking-tight">Creative Portfolio</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent mt-6 mx-auto rounded-full" />
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {Object.keys(groups).map((k) => (
              <button
                key={k}
                onClick={() => setCat(k)}
                className={`rounded-full px-5 py-2 text-sm font-bold border transition-colors ${cat === k ? "bg-primary text-white border-primary" : "border-white/10 text-muted-foreground hover:text-primary"}`}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
            {shown.map((project) => (
              <PortfolioCard key={project.title} project={project} onClick={() => setActiveImage(project.image)} />
            ))}
          </div>
        </div>
      </section>

      {activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-background/95 backdrop-blur-xl animate-fade-in"
          onClick={() => setActiveImage(null)}
        >
          <div className="relative max-w-7xl w-full h-full flex items-center justify-center cursor-zoom-out">
            <img
              src={activeImage}
              className="max-w-full max-h-full rounded-2xl shadow-glow-lg border border-white/10 object-contain animate-scale-in"
              alt="Project View"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            />
          </div>
        </div>
      )}
    </>
  );
}

function PortfolioCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <button onClick={onClick} className="group relative block w-full aspect-[4/5] overflow-hidden rounded-2xl border border-white/5 text-left">
      <img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 bg-gradient-to-t from-black/85 to-transparent">
        <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-black">{project.category}</p>
        <p className="text-sm md:text-base font-display font-bold text-white leading-tight">{project.title}</p>
      </div>
      <span className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
        <Maximize2 className="h-4 w-4" />
      </span>
    </button>
  );
}


import { useState } from "react";
import { Maximize2 } from "lucide-react";

/* ================= IMAGES ================= */

import gtr911 from "@/assets/portfolio/911 GTR Precision.webp";
import gtr911_t from "@/assets/portfolio/thumbs/911 GTR Precision.webp";
import blackFriday from "@/assets/portfolio/Black Friday Luxury Deals.webp";
import blackFriday_t from "@/assets/portfolio/thumbs/Black Friday Luxury Deals.webp";
import burgerBlast from "@/assets/portfolio/Burger Blast Campaign.webp";
import burgerBlast_t from "@/assets/portfolio/thumbs/Burger Blast Campaign.webp";
import colaBrand from "@/assets/portfolio/Cola Brand – Power & Competition Campaign.webp";
import colaBrand_t from "@/assets/portfolio/thumbs/Cola Brand – Power & Competition Campaign.webp";
import darkFantasy from "@/assets/portfolio/Dark Fantasy Character Concept.webp";
import darkFantasy_t from "@/assets/portfolio/thumbs/Dark Fantasy Character Concept.webp";
import energyAd from "@/assets/portfolio/Energy Drink Advertising Concept.webp";
import energyAd_t from "@/assets/portfolio/thumbs/Energy Drink Advertising Concept.webp";
import energyMotion from "@/assets/portfolio/Energy In Motio.webp";
import energyMotion_t from "@/assets/portfolio/thumbs/Energy In Motio.webp";
import epicFantasy from "@/assets/portfolio/Epic Fantasy Illustration.webp";
import epicFantasy_t from "@/assets/portfolio/thumbs/Epic Fantasy Illustration.webp";
import f1Victory from "@/assets/portfolio/F1 Victory Visual.webp";
import f1Victory_t from "@/assets/portfolio/thumbs/F1 Victory Visual.webp";
import iconicDrop from "@/assets/portfolio/Iconic Drop – Limited Edition.webp";
import iconicDrop_t from "@/assets/portfolio/thumbs/Iconic Drop – Limited Edition.webp";
import kinjiClass from "@/assets/portfolio/Kinji Class – Luxury Motion.webp";
import kinjiClass_t from "@/assets/portfolio/thumbs/Kinji Class – Luxury Motion.webp";
import palestine from "@/assets/portfolio/Palestine Lemon Soda Social Campaign.webp";
import palestine_t from "@/assets/portfolio/thumbs/Palestine Lemon Soda Social Campaign.webp";
import personalBrand from "@/assets/portfolio/Personal Brand – Artistic Touches.webp";
import personalBrand_t from "@/assets/portfolio/thumbs/Personal Brand – Artistic Touches.webp";
import sushi from "@/assets/portfolio/Premium Sushi Experience.webp";
import sushi_t from "@/assets/portfolio/thumbs/Premium Sushi Experience.webp";
import ramen from "@/assets/portfolio/Ramen Rush Menu.webp";
import ramen_t from "@/assets/portfolio/thumbs/Ramen Rush Menu.webp";
import redbullElectric from "@/assets/portfolio/Red Bull Electric Power Visual.webp";
import redbullElectric_t from "@/assets/portfolio/thumbs/Red Bull Electric Power Visual.webp";
import redbullNeon from "@/assets/portfolio/Red Bull Neon Energy Concept.webp";
import redbullNeon_t from "@/assets/portfolio/thumbs/Red Bull Neon Energy Concept.webp";
import roaster from "@/assets/portfolio/Roaster Order Now.webp";
import roaster_t from "@/assets/portfolio/thumbs/Roaster Order Now.webp";
import sauvage from "@/assets/portfolio/Sauvage Noir.webp";
import sauvage_t from "@/assets/portfolio/thumbs/Sauvage Noir.webp";
import supra from "@/assets/portfolio/Supra Velocity.webp";
import supra_t from "@/assets/portfolio/thumbs/Supra Velocity.webp";
import theyDontCare from "@/assets/portfolio/They Don’t Care About U.webp";
import theyDontCare_t from "@/assets/portfolio/thumbs/They Don’t Care About U.webp";
import timeless from "@/assets/portfolio/Timeless Precisio.webp";
import timeless_t from "@/assets/portfolio/thumbs/Timeless Precisio.webp";
import unleash from "@/assets/portfolio/Unleash The Beas.webp";
import unleash_t from "@/assets/portfolio/thumbs/Unleash The Beas.webp";
import upgrade from "@/assets/portfolio/Upgrade Your Styl.webp";
import upgrade_t from "@/assets/portfolio/thumbs/Upgrade Your Styl.webp";
import urban from "@/assets/portfolio/Urban .webp";
import urban_t from "@/assets/portfolio/thumbs/Urban .webp";

/* ================= DATA ================= */

type Project = {
  title: string;
  category: string;
  image: string;
  thumb: string;
};

const projects: Project[] = [
  { title: "911 GTR Precision", category: "Automotive", image: gtr911, thumb: gtr911_t },
  { title: "Black Friday Luxury Deals", category: "E-Commerce", image: blackFriday, thumb: blackFriday_t },
  { title: "Burger Blast Campaign", category: "Food Advertising", image: burgerBlast, thumb: burgerBlast_t },
  { title: "Cola Brand Campaign", category: "Branding", image: colaBrand, thumb: colaBrand_t },
  { title: "Dark Fantasy Character", category: "Concept Art", image: darkFantasy, thumb: darkFantasy_t },
  { title: "Energy Drink Advertising", category: "Advertising", image: energyAd, thumb: energyAd_t },
  { title: "Energy In Motion", category: "Motion Visual", image: energyMotion, thumb: energyMotion_t },
  { title: "Epic Fantasy Illustration", category: "Illustration", image: epicFantasy, thumb: epicFantasy_t },
  { title: "F1 Victory Visual", category: "Sports Visual", image: f1Victory, thumb: f1Victory_t },
  { title: "Iconic Drop Limited Edition", category: "Luxury Branding", image: iconicDrop, thumb: iconicDrop_t },
  { title: "Kinji Class Luxury Motion", category: "Luxury Motion", image: kinjiClass, thumb: kinjiClass_t },
  { title: "Palestine Lemon Soda", category: "Social Campaign", image: palestine, thumb: palestine_t },
  { title: "Personal Brand Touches", category: "Personal Branding", image: personalBrand, thumb: personalBrand_t },
  { title: "Premium Sushi Experience", category: "Food Branding", image: sushi, thumb: sushi_t },
  { title: "Ramen Rush Menu", category: "Menu Design", image: ramen, thumb: ramen_t },
  { title: "Red Bull Electric Power", category: "Energy Visual", image: redbullElectric, thumb: redbullElectric_t },
  { title: "Red Bull Neon Energy", category: "Brand Concept", image: redbullNeon, thumb: redbullNeon_t },
  { title: "Roaster Order Now", category: "Food Advertising", image: roaster, thumb: roaster_t },
  { title: "Sauvage Noir", category: "Luxury Visual", image: sauvage, thumb: sauvage_t },
  { title: "Supra Velocity", category: "Automotive", image: supra, thumb: supra_t },
  { title: "They Don’t Care About U", category: "Awareness", image: theyDontCare, thumb: theyDontCare_t },
  { title: "Timeless Precision", category: "Luxury Design", image: timeless, thumb: timeless_t },
  { title: "Unleash The Beast", category: "Energy Campaign", image: unleash, thumb: unleash_t },
  { title: "Upgrade Your Style", category: "Product Advertising", image: upgrade, thumb: upgrade_t },
  { title: "Urban Streetwear", category: "Fashion", image: urban, thumb: urban_t },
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
            <img loading="lazy" decoding="async"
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
      <img src={project.thumb} alt={project.title} loading="lazy" decoding="async" width={560} height={700} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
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

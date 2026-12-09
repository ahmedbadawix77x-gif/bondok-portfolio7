import { Link } from "react-router-dom";
import a from "@/assets/portfolio/thumbs/911 GTR Precision.webp";
import b from "@/assets/portfolio/thumbs/Burger Blast Campaign.webp";
import c from "@/assets/portfolio/thumbs/Premium Sushi Experience.webp";
import d from "@/assets/portfolio/thumbs/Red Bull Neon Energy Concept.webp";
import e from "@/assets/portfolio/thumbs/Epic Fantasy Illustration.webp";
import f from "@/assets/portfolio/thumbs/Sauvage Noir.webp";

const items = [
  { t: "911 GTR Precision", c: "Automotive", i: a },
  { t: "Burger Blast Campaign", c: "Food Advertising", i: b },
  { t: "Premium Sushi Experience", c: "Food Branding", i: c },
  { t: "Red Bull Neon Energy", c: "Brand Concept", i: d },
  { t: "Epic Fantasy Illustration", c: "Illustration", i: e },
  { t: "Sauvage Noir", c: "Luxury Visual", i: f },
];

export function Featured() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-primary text-[10px] uppercase tracking-[0.4em] font-black">Selected Work</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-4">Campaigns &amp; Concepts</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {items.map((x, n) => (
            <Link to="/work" key={x.t} className="group card-sharp block aspect-[4/5]">
              <img src={x.i} alt={x.t} loading="lazy" decoding="async" width={560} height={700} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute z-10 inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="idx">0{n + 1} / {x.c}</p>
                <p className="text-sm md:text-base font-display font-bold text-white">{x.t}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/work" className="inline-block rounded-full bg-primary px-8 py-3 font-bold text-white shadow-xl hover:scale-[1.03] transition-transform">View all work</Link>
        </div>
      </div>
    </section>
  );
}

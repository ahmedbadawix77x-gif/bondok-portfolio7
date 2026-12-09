import { Instagram, Facebook, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/40 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <Link to="/" aria-label="Bondok - home"><img src={`${import.meta.env.BASE_URL}logo-white.svg`} alt="Bondok" className="h-16 w-auto" height={64} /></Link>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/ahmed_bondok_30/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="footer-icon"
            >
              <Instagram className="w-5 h-5" />
            </a>

            <a
              href="https://www.facebook.com/AhmedBondok30?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="footer-icon"
            >
              <Facebook className="w-5 h-5" />
            </a>

            <a
              href="mailto:ahmedashraff497@gmail.com?subject=Contact from Portfolio"
              aria-label="Email"
              className="footer-icon"
            >
              <Mail className="w-5 h-5" />
            </a>

            <a
              href="https://www.behance.net/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Behance"
              className="footer-icon font-semibold tracking-wide"
            >
              Be
            </a>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>© {currentYear} Bondok. All rights reserved.</span>
          <span>
            <a href="#" className="hover:text-primary transition-colors">تصميم وتنفيذ: أحمد بدوي</a>
            {" · "}
            <a href="https://wa.me/201005527719" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">WhatsApp</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

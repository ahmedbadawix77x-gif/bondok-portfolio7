import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export function Layout({ children, top = true }: { children: ReactNode; top?: boolean }) {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <main className={top ? "pt-16" : ""}>{children}</main>
      <Footer />
    </div>
  );
}

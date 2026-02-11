import { useState } from "react";
import { Link, useLocation } from "wouter";
import { TerminalOverlay } from "./TerminalOverlay";
import { BookOpen } from "lucide-react";
import cmLogo from "@assets/logo.png"; // Assuming standard assets setup, otherwise use icon

export function Navbar() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [location] = useLocation();

  return (
    <>
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Section - Trigger for Terminal */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsTerminalOpen(true)}
              className="group relative flex items-center gap-3 transition-transform active:scale-95 outline-none"
              title="Click for Terminal Access"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:border-primary transition-colors">
                {/* Fallback to icon if image fails or isn't present, but ideally use logo */}
                <span className="text-xl font-display font-bold text-primary">🕉️</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="font-display font-bold text-lg leading-none text-foreground">
                  Chinmaya Mission
                </span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium group-hover:text-primary transition-colors">
                  Publications
                </span>
              </div>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 md:gap-2">
            <Link 
              href="/" 
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                location === "/" 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              Catalog
            </Link>
            {/* Hidden admin link for those who know, or visible only if admin session existed (out of scope) */}
            {/* <Link href="/admin" className="...">Admin</Link> */}
          </nav>
        </div>
      </header>

      <TerminalOverlay 
        isOpen={isTerminalOpen} 
        onClose={() => setIsTerminalOpen(false)} 
      />
    </>
  );
}

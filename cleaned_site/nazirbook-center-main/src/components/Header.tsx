import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.jpg";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/books", label: "Books" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      {/* Top utility bar */}
      <div className="hidden md:block bg-primary text-primary-foreground text-xs">
        <div className="container-page flex h-9 items-center justify-between">
          <span className="opacity-90">📍 {SITE.address}</span>
          <div className="flex items-center gap-5">
            <a href={`tel:${SITE.phoneIntl}`} className="inline-flex items-center gap-1.5 hover:text-gold transition-colors">
              <Phone className="h-3.5 w-3.5" /> {SITE.phone}
            </a>
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Facebook</a>
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Instagram</a>
            <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-gold">YouTube</a>
          </div>
        </div>
      </div>

      <div className="container-page flex h-16 md:h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
          <div className="h-10 w-10 md:h-11 md:w-11 overflow-hidden rounded-lg shadow-soft ring-1 ring-border group-hover:scale-105 transition-transform">
            <img src={logo} alt="Nazir Book Center logo" className="h-full w-full object-cover" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg md:text-xl font-bold text-foreground">Nazir Book Center</div>
            <div className="text-[11px] text-muted-foreground -mt-0.5">Faisalabad · Since 2006 · 20 Years of Trust</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "text-accent"
                    : "text-foreground/75 hover:text-foreground hover:bg-secondary"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex bg-accent hover:bg-accent/90 text-accent-foreground">
            <a href={`tel:${SITE.phoneIntl}`}>
              <Phone className="h-4 w-4" /> Call Now
            </a>
          </Button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid place-items-center h-10 w-10 rounded-md hover:bg-secondary"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border bg-background animate-fade-up">
          <nav className="container-page py-4 flex flex-col">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "px-3 py-3 rounded-md text-base font-medium",
                    isActive ? "bg-secondary text-accent" : "text-foreground/80"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href={`tel:${SITE.phoneIntl}`}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-accent text-accent-foreground py-3 font-semibold"
            >
              <Phone className="h-4 w-4" /> Call {SITE.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

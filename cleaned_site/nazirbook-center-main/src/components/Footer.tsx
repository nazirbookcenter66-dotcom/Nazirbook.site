import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Phone, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 overflow-hidden rounded-lg ring-1 ring-primary-foreground/20">
              <img src={logo} alt="Nazir Book Center logo" className="h-full w-full object-cover" />
            </div>
            <span className="font-display text-2xl font-bold">Nazir Book Center</span>
          </div>
          <p className="mt-4 text-primary-foreground/75 max-w-sm leading-relaxed">
            Your trusted bookstore & printing partner in Faisalabad. Quality books,
            stationery, photocopy and printing services at affordable prices.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full bg-primary-foreground/10 hover:bg-gold hover:text-gold-foreground transition-colors">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full bg-primary-foreground/10 hover:bg-gold hover:text-gold-foreground transition-colors">
              <Instagram className="h-4 w-4" />
            </a>
            <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"
              className="grid h-10 w-10 place-items-center rounded-full bg-primary-foreground/10 hover:bg-gold hover:text-gold-foreground transition-colors">
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-primary-foreground/75">
            {[
              ["Home", "/"],
              ["About Us", "/about"],
              ["Books", "/books"],
              ["Services", "/services"],
              ["Contact", "/contact"],
            ].map(([l, h]) => (
              <li key={h}>
                <Link to={h} className="hover:text-gold transition-colors">{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2.5"><MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold" /> {SITE.address}</li>
            <li>
              <a href={`tel:${SITE.phoneIntl}`} className="flex gap-2.5 hover:text-gold">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-gold" /> {SITE.phone}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                WhatsApp: {SITE.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-page py-5 text-xs text-primary-foreground/60 flex flex-col md:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Nazir Book Center. All rights reserved.</span>
          <span>Bookstore · Photocopy · Printing in Faisalabad</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

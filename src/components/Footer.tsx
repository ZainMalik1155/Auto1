import { Link } from "react-router-dom";
import { Phone, MapPin, Clock, Mail, Facebook, Instagram } from "lucide-react";
import towIcon from "@/assets/tow-icon.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Scrolling text band */}
      <div className="bg-accent py-3 overflow-hidden">
        <div className="scrolling-text whitespace-nowrap flex gap-12 text-accent-foreground font-semibold text-sm tracking-wider uppercase">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="flex items-center gap-3">
              <span>24/7 Emergency Towing</span>
              <span className="text-xs">★</span>
              <span>Roadside Assistance</span>
              <span className="text-xs">★</span>
              <span>Auto Repair</span>
              <span className="text-xs">★</span>
              <span>Jump Start</span>
              <span className="text-xs">★</span>
              <span>Lockout Service</span>
              <span className="text-xs">★</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={towIcon} alt="" className="w-10 h-10 floating-animation" />
              <div>
                <span className="font-display text-lg font-bold block">Sam's N Son</span>
                <span className="text-xs opacity-70">24hr Towing & Auto Repair</span>
              </div>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Wayne County's trusted towing and roadside assistance company since 2014.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/services", label: "Services" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-all duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {["24 Hour Towing", "Roadside Assistance", "Jump Start", "Lockout Service", "Tire Change", "Auto Repair"].map((s) => (
                <li key={s}>
                  <span className="text-sm opacity-70">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                <a href="tel:3139996070" className="text-sm opacity-70 hover:opacity-100 transition-opacity">(313) 999-6070</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                <span className="text-sm opacity-70">4970 S Beech Daly St, Dearborn Heights, MI 48125</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                <span className="text-sm opacity-70">Open 24/7</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors duration-300">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center">
          <p className="text-sm opacity-50">
            © {new Date().getFullYear()} Sam's N Son 24 Hour Towing & Auto Repair. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import {
  Phone,
  Mail,
  MapPin,
  ArrowUp,
  Linkedin,
  Facebook,
  X
} from "lucide-react";

import { Link } from "react-router-dom";
import { services } from "@/data/services";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sectors = [
    "Healthcare",
    "Hospitality",
    "Group Housing",
    "Commercial",
    "Infrastructure",
    "Industrial",
  ];

  return (
    <footer className="bg-foreground pt-16 pb-8">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img
                src="/logo.png"
                alt="ABL Hospitech Logo"
                className="h-12 w-auto"
              />
            </Link>

            <p className="text-background/70 text-sm mb-6 leading-relaxed">
              Complete MEP consultancy solutions for Healthcare, Hospitality,
              Infrastructure, and Housing sectors since 2005.
            </p>

            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Linkedin className="w-5 h-5 text-background" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5 text-background" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <X className="w-5 h-5 text-background" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-background mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-background/70 hover:text-primary text-sm transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectors */}
          <div>
            <h4 className="text-lg font-semibold text-background mb-6">Sectors</h4>
            <ul className="space-y-3">
              {sectors.map((sector, index) => (
                <li key={index}>
                  <Link
                    to="/projects"
                    className="text-background/70 hover:text-primary text-sm transition-colors"
                  >
                    {sector}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-background mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-background/70 text-sm">
                  G-155, Basement, Kalkaji, New Delhi 110 019
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+911141625566"
                  className="text-background/70 hover:text-primary text-sm transition-colors"
                >
                  +91-11-41625566
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:abl@ablhospitech.com"
                  className="text-background/70 hover:text-primary text-sm transition-colors"
                >
                  abl@ablhospitech.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} ABL Hospitech Pvt. Ltd. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link to="/about" className="text-background/50 hover:text-primary text-sm transition-colors">
              About
            </Link>
            <Link to="/services" className="text-background/50 hover:text-primary text-sm transition-colors">
              Services
            </Link>
            <Link to="/projects" className="text-background/50 hover:text-primary text-sm transition-colors">
              Projects
            </Link>
            <Link to="/contact" className="text-background/50 hover:text-primary text-sm transition-colors">
              Contact
            </Link>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-background/70 hover:text-primary text-sm transition-colors"
          >
            Back to Top
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { services } from "@/data/services";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="hidden md:block bg-primary text-primary-foreground py-2">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+911141625566" className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              +91-11-41625566
            </a>
            <a href="mailto:abl@ablhospitech.com" className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              abl@ablhospitech.com
            </a>
          </div>
          <span className="opacity-80">Since 2005 | 50+ Years of Expertise</span>
        </div>
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`sticky top-0 z-50 transition-all ${isScrolled ? "bg-background/95 backdrop-blur shadow" : "bg-background"
          }`}
      >
        <div className="container mx-auto py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="ABL Hospitech" className="h-12 w-auto" />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/about" className="nav-link">About</Link>

              {/* Services Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="nav-link flex items-center gap-1"
                >
                  Services
                  <ChevronDown className={`w-4 h-4 ${isServicesOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute mt-4 w-72 bg-background border rounded-xl shadow z-50"
                    >
                      <div className="p-2">
                        <Link
                          to="/services"
                          className="block px-4 py-3 font-semibold border-b"
                          onClick={() => setIsServicesOpen(false)}
                        >
                          All Services
                        </Link>

                        {services.map(service => (
                          <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            onClick={() => setIsServicesOpen(false)}
                            className="flex items-center gap-3 px-4 py-2 hover:bg-primary/10 rounded"
                          >
                            <service.icon className="w-4 h-4 text-primary" />
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/projects" className="nav-link">Projects</Link>
              <Link to="/contact" className="nav-link">Contact</Link>
            </div>

            {/* CTA */}
            <div className="hidden lg:block">
              <Link to="/contact">
                <Button variant="accent">Get a Quote</Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t bg-background overflow-hidden"
            >
              <div className="container py-6 space-y-4">
                <Link
                  to="/"
                  className="block text-lg font-medium hover:text-primary transition-colors px-2 py-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>

                <Link
                  to="/about"
                  className="block text-lg font-medium hover:text-primary transition-colors px-2 py-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </Link>

                <div className="space-y-2">
                  <button
                    onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                    className="flex justify-between items-center w-full text-lg font-medium hover:text-primary transition-colors px-2 py-1"
                  >
                    Services
                    <ChevronDown className={`w-5 h-5 transition-transform ${isMobileServicesOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {isMobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="pl-6 space-y-3 overflow-hidden"
                      >
                        <Link
                          to="/services"
                          className="block text-base text-muted-foreground hover:text-primary transition-colors"
                          onClick={() => {
                            setIsMobileServicesOpen(false);
                            setIsMobileMenuOpen(false);
                          }}
                        >
                          All Services
                        </Link>
                        {services.map(service => (
                          <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            className="block text-base text-muted-foreground hover:text-primary transition-colors"
                            onClick={() => {
                              setIsMobileServicesOpen(false);
                              setIsMobileMenuOpen(false);
                            }}
                          >
                            {service.title}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  to="/projects"
                  className="block text-lg font-medium hover:text-primary transition-colors px-2 py-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Projects
                </Link>

                <Link
                  to="/contact"
                  className="block text-lg font-medium hover:text-primary transition-colors px-2 py-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact
                </Link>

                <div className="pt-4 border-t">
                  <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="accent" className="w-full h-12 text-base font-bold shadow-elevated">
                      Get a Quote
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;

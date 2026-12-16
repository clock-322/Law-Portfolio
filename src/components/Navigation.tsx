import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import Logo from "../img/logo2.jpeg";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPracticesOpen, setIsPracticesOpen] = useState(false);
  const practicesRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (practicesRef.current && !practicesRef.current.contains(event.target as Node)) {
        setIsPracticesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsPracticesOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Practices", path: "/practices", hasDropdown: true },
    { name: "Industries & Sectors", path: "/industries" },
    { name: "Our Journey", path: "/our-journey" },
    { name: "Contact Us", path: "/contact" },
  ];

  const practicesDropdown = [
    { name: "All Practice Areas", path: "/practices" },
    { name: "Corporate & Commercial Law", path: "/practices#corporate-commercial" },
    { name: "Banking, Finance & Markets", path: "/practices#banking-finance" },
    { name: "Dispute Resolution", path: "/practices#dispute-resolution" },
    { name: "Regulatory & Compliance", path: "/practices#regulatory-governance" },
    { name: "Technology, IP & Data", path: "/practices#technology-ip" },
    { name: "Infrastructure & Energy", path: "/practices#infrastructure-energy" },
    { name: "Employment & Taxation", path: "/practices#employment-taxation" },
    { name: "Online Dispute Resolution (ODR)", path: "/odr" },
  ];

  const isActive = (path: string) => {
    if (path === "/practices") return location.pathname === "/practices" || location.pathname === "/odr";
    return location.pathname === path;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg py-2"
          : "bg-white/95 backdrop-blur-sm py-3"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <img src={Logo} className="h-12 w-auto" alt="Samvidhi Legal Solutions LLP" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) =>
              item.hasDropdown ? (
                <div key={item.name} className="relative" ref={practicesRef}>
                  <button
                    className={`text-sm font-medium transition-colors duration-200 inline-flex items-center ${
                      isActive(item.path)
                        ? "text-law-gold border-b-2 border-law-gold pb-1"
                        : "text-gray-700 hover:text-royal-blue"
                    }`}
                    onClick={() => setIsPracticesOpen(!isPracticesOpen)}
                  >
                    {item.name}
                    <ChevronDown className={`ml-1 w-3.5 h-3.5 transition-transform ${isPracticesOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isPracticesOpen && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50">
                      {practicesDropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-royal-blue transition-colors"
                          onClick={() => setIsPracticesOpen(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive(item.path)
                      ? "text-law-gold border-b-2 border-law-gold pb-1"
                      : "text-gray-700 hover:text-royal-blue"
                  }`}
                >
                  {item.name}
                </Link>
              )
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 pt-4">
              {navItems.map((item) => (
                <div key={item.name}>
                  <Link
                    to={item.path}
                    className={`text-sm font-medium transition-colors duration-200 block ${
                      isActive(item.path)
                        ? "text-law-gold"
                        : "text-gray-700 hover:text-royal-blue"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.hasDropdown && (
                    <div className="ml-4 mt-2 space-y-2 border-l-2 border-gray-200 pl-3">
                      {practicesDropdown.slice(1).map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          className="block text-xs text-gray-500 hover:text-royal-blue transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

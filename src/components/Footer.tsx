import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Logo from "../img/logo.jpeg";

const Footer = () => {
  return (
    <footer className="text-white" style={{ backgroundColor: "#100422" }}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img src={Logo} className="h-16 w-auto rounded-lg" alt="Samvidhi Legal Solutions LLP" />
            <p className="text-gray-300 leading-relaxed">
              Samvidhi Legal Solutions LLP is committed to empowering justice and enabling progress through dedicated legal representation and expert counsel.
            </p>
            <p className="text-law-gold italic text-sm font-medium">
              "Empowering Justice, Enabling Progress"
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-law-gold">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "About Us", path: "/about" },
                { name: "Our Practices", path: "/practices" },
                { name: "Industries & Sectors", path: "/industries" },
                { name: "Our Journey", path: "/our-journey" },
                { name: "Our Team", path: "/attorneys" },
                { name: "Testimonials", path: "/testimonials" },
                { name: "Blog", path: "/blog" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-law-gold transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-law-gold">Practice Areas</h4>
            <ul className="space-y-2">
              {[
                { name: "Corporate & Commercial Law", path: "/practices#corporate-commercial" },
                { name: "Banking, Finance & Markets", path: "/practices#banking-finance" },
                { name: "Dispute Resolution", path: "/practices#dispute-resolution" },
                { name: "Regulatory & Compliance", path: "/practices#regulatory-governance" },
                { name: "Technology, IP & Data", path: "/practices#technology-ip" },
                { name: "Online Dispute Resolution", path: "/odr" },
              ].map((area) => (
                <li key={area.name}>
                  <Link
                    to={area.path}
                    className="text-gray-300 hover:text-law-gold transition-colors duration-200"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-law-gold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-law-gold mt-1 flex-shrink-0" />
                <p className="text-gray-300">
                  Samvidhi Legal Solutions LLP
                  <br />
                  Gautam Buddha Nagar (Noida), Uttar Pradesh
                  <br />
                  India
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-law-gold" />
                <p className="text-gray-300">+91 94243 15606</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-law-gold" />
                <p className="text-gray-300 text-sm">samvidhilegalsolutionsllp@gmail.com</p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-law-gold mt-1" />
                <div className="text-gray-300">
                  <p>Mon-Fri: 9:00 AM - [Closing time TBC]</p>
                  <p>Sat-Sun: By Appointment Only</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-center items-center">
            <p className="text-gray-300 text-sm">
              &copy; {new Date().getFullYear()} Samvidhi Legal Solutions LLP. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

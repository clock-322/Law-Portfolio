import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Building2,
  Landmark,
  Scale,
  Shield,
  Cpu,
  Home as HomeIcon,
  Briefcase,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from "lucide-react";
import { practiceCategories } from "@/data/practices";

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Landmark,
  Scale,
  Shield,
  Cpu,
  Home: HomeIcon,
  Briefcase,
};

const Practices = () => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleCategory = (id: string) => {
    setExpandedCategory((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section
        className="relative py-32 flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, #1b0738 0%, #2d1059 50%, #1b0738 100%)",
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Our Practices</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Comprehensive legal services across corporate, banking, dispute resolution, regulatory,
            technology, infrastructure, and employment law.
          </p>
          <div className="flex items-center justify-center mt-6 text-sm text-gray-400">
            <Link to="/" className="hover:text-law-gold transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-law-gold">Our Practices</span>
          </div>
        </div>
      </section>

      {/* Practice Categories Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-royal-blue mb-6">Areas of Practice</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our firm provides expert legal counsel across a wide range of practice areas,
              delivering tailored solutions for individuals, businesses, and institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {practiceCategories.map((category) => {
              const IconComponent = iconMap[category.icon] || Scale;
              return (
                <Card
                  key={category.id}
                  className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                  onClick={() => {
                    toggleCategory(category.id);
                    if (expandedCategory !== category.id) {
                      setTimeout(() => {
                        document.getElementById(category.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }, 100);
                    }
                  }}
                >
                  <CardContent className="p-8 text-center">
                    <div className="flex justify-center mb-6">
                      <div className="w-20 h-20 bg-royal-blue rounded-full flex items-center justify-center group-hover:bg-law-gold transition-colors duration-300">
                        <IconComponent className="w-10 h-10 text-law-gold group-hover:text-royal-blue transition-colors duration-300" />
                      </div>
                    </div>
                    <h3 className="text-xl font-serif font-semibold text-royal-blue mb-3">
                      {category.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">
                      {category.subAreas.length} practice areas
                    </p>
                    <div className="flex items-center justify-center text-law-gold text-sm font-medium">
                      View Details
                      {expandedCategory === category.id ? (
                        <ChevronUp className="ml-1 w-4 h-4" />
                      ) : (
                        <ChevronDown className="ml-1 w-4 h-4" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* ODR Highlight */}
          <div className="bg-gray-50 rounded-lg p-8 mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-serif font-bold text-royal-blue mb-2">
                Online Dispute Resolution (ODR)
              </h3>
              <p className="text-gray-600">
                Explore our dedicated ODR services for efficient, technology-enabled dispute resolution.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="bg-law-gold hover:bg-law-gold/90 text-royal-blue font-semibold px-8 whitespace-nowrap"
            >
              <Link to="/odr">
                Explore ODR <ExternalLink className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4">
          {practiceCategories.map((category) => {
            const IconComponent = iconMap[category.icon] || Scale;
            const isExpanded = expandedCategory === category.id;

            return (
              <div
                key={category.id}
                id={category.id}
                className={`mb-12 transition-all duration-300 ${isExpanded ? "block" : "hidden"}`}
              >
                <div className="flex items-center mb-8">
                  <div className="w-14 h-14 bg-royal-blue rounded-full flex items-center justify-center mr-4">
                    <IconComponent className="w-7 h-7 text-law-gold" />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-royal-blue">{category.title}</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.subAreas.map((sub, idx) => (
                    <Card key={idx} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <h4 className="text-lg font-serif font-semibold text-royal-blue mb-3">
                          {sub.title}
                        </h4>
                        <p className="text-gray-500 text-sm leading-relaxed mb-4">{sub.description}</p>
                        <Link
                          to="/contact"
                          className="text-law-gold text-sm font-medium hover:underline inline-flex items-center"
                        >
                          Enquire Now <ArrowRight className="ml-1 w-3 h-3" />
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 relative"
        style={{
          background: "linear-gradient(135deg, #1b0738 0%, #2d1059 50%, #1b0738 100%)",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
            Need Legal Counsel?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Contact us today. Our team will assess your requirements and provide expert guidance.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-law-gold hover:bg-law-gold/90 text-royal-blue font-semibold px-8 py-4 text-lg"
          >
            <Link to="/contact">
              Contact Us <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Practices;

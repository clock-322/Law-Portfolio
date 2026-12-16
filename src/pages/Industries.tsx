import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Wheat,
  Plane,
  Car,
  Factory,
  Landmark,
  FlaskConical,
  ShoppingBag,
  ShieldCheck,
  ShoppingCart,
  GraduationCap,
  BookOpen,
  Wallet,
  Sprout,
  UtensilsCrossed,
  HeartPulse,
  Hotel,
  Flame,
  Film,
  Stethoscope,
  TrainFront,
  Pickaxe,
  Package,
  Pill,
  Lock,
  Zap,
  Sun,
  Building,
  Ship,
  Satellite,
  X,
} from "lucide-react";
import { industrySectors } from "@/data/industries";
import { practiceCategories } from "@/data/practices";

const iconMap: Record<string, React.ElementType> = {
  Wheat, Plane, Car, Factory, Landmark, FlaskConical, ShoppingBag, ShieldCheck,
  ShoppingCart, GraduationCap, BookOpen, Wallet, Sprout, UtensilsCrossed,
  HeartPulse, Hotel, Flame, Film, Stethoscope, TrainFront, Pickaxe, Package,
  Pill, Lock, Zap, Sun, Building, Ship, Satellite,
};

const Industries = () => {
  const [selectedSector, setSelectedSector] = useState<string | null>(null);

  const selected = industrySectors.find((s) => s.id === selectedSector);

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
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Industries & Sectors</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            We serve a diverse range of industries with specialized legal expertise tailored
            to each sector's unique regulatory and commercial landscape.
          </p>
          <div className="flex items-center justify-center mt-6 text-sm text-gray-400">
            <Link to="/" className="hover:text-law-gold transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-law-gold">Industries & Sectors</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold text-royal-blue mb-6">
              Sector-Specific Legal Expertise
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              [Professional introduction pending — content to be supplied by firm. This section
              will describe the firm's approach to providing industry-specific legal solutions.]
            </p>
          </div>
        </div>
      </section>

      {/* Industry Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {industrySectors.map((sector) => {
              const IconComponent = iconMap[sector.icon] || Building;
              return (
                <Card
                  key={sector.id}
                  className="group border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                  onClick={() => setSelectedSector(sector.id)}
                >
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center mb-4">
                      <div className="w-14 h-14 bg-royal-blue rounded-full flex items-center justify-center group-hover:bg-law-gold transition-colors duration-300">
                        <IconComponent className="w-7 h-7 text-law-gold group-hover:text-royal-blue transition-colors duration-300" />
                      </div>
                    </div>
                    <h3 className="text-sm font-serif font-semibold text-royal-blue mb-2">
                      {sector.title}
                    </h3>
                    <span className="text-law-gold text-xs font-medium inline-flex items-center">
                      Learn More <ArrowRight className="ml-1 w-3 h-3" />
                    </span>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white max-w-2xl w-full rounded-lg shadow-2xl max-h-[80vh] flex flex-col">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-4">
                {(() => {
                  const IC = iconMap[selected.icon] || Building;
                  return (
                    <div className="w-12 h-12 bg-royal-blue rounded-full flex items-center justify-center">
                      <IC className="w-6 h-6 text-law-gold" />
                    </div>
                  );
                })()}
                <h2 className="text-2xl font-serif font-bold text-royal-blue">{selected.title}</h2>
              </div>
              <button
                onClick={() => setSelectedSector(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              <p className="text-gray-600 leading-relaxed mb-6">{selected.description}</p>
              <div>
                <h4 className="text-lg font-semibold text-royal-blue mb-3">Related Practice Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {selected.relatedPractices.map((practiceId) => {
                    const practice = practiceCategories.find((p) => p.id === practiceId);
                    if (!practice) return null;
                    return (
                      <Link
                        key={practiceId}
                        to="/practices"
                        className="bg-royal-blue/10 text-royal-blue px-4 py-2 rounded-full text-sm font-medium hover:bg-royal-blue/20 transition-colors"
                      >
                        {practice.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setSelectedSector(null)}
                className="border-gray-300"
              >
                Close
              </Button>
              <Button
                asChild
                className="bg-law-gold hover:bg-law-gold/90 text-royal-blue font-semibold"
              >
                <Link to="/contact">Enquire About This Sector</Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section
        className="py-20 relative"
        style={{
          background: "linear-gradient(135deg, #1b0738 0%, #2d1059 50%, #1b0738 100%)",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
            Industry-Specific Legal Support
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Our team brings sector-specific knowledge to deliver targeted legal solutions.
            Contact us to discuss your industry-specific needs.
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

export default Industries;

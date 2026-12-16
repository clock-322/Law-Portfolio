import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const OurJourney = () => {
  const milestones = [
    { year: "2019", event: "[Milestone pending — content to be supplied by firm]" },
    { year: "2020", event: "[Milestone pending — content to be supplied by firm]" },
    { year: "2021", event: "[Milestone pending — content to be supplied by firm]" },
    { year: "2022", event: "Samvidhi Legal Solutions LLP formally established" },
    { year: "2023", event: "[Milestone pending — content to be supplied by firm]" },
    { year: "2024", event: "[Milestone pending — content to be supplied by firm]" },
    { year: "2025", event: "[Milestone pending — content to be supplied by firm]" },
    { year: "2026", event: "[Milestone pending — content to be supplied by firm]" },
  ];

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
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Our Journey</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            The story of Samvidhi Legal Solutions LLP — from inception to where we are today.
          </p>
          <div className="flex items-center justify-center mt-6 text-sm text-gray-400">
            <Link to="/" className="hover:text-law-gold transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-law-gold">Our Journey</span>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-royal-blue mb-6">
              2019 — 2026
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A chronological overview of our growth and milestones.
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Central line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block"></div>

            {milestones.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div key={index} className="relative mb-12 last:mb-0">
                  {/* Mobile layout */}
                  <div className="md:hidden flex items-start">
                    <div className="flex-shrink-0 w-20 text-right mr-4">
                      <span className="text-law-gold font-bold text-lg">{milestone.year}</span>
                    </div>
                    <div className="relative flex-shrink-0">
                      <div className="w-5 h-5 bg-law-gold rounded-full mt-1 border-4 border-white shadow-md"></div>
                      {index < milestones.length - 1 && (
                        <div className="absolute top-6 left-2 w-0.5 h-12 bg-gray-200"></div>
                      )}
                    </div>
                    <div className="ml-4 bg-gray-50 p-4 rounded-lg shadow-sm flex-1">
                      <p className="text-gray-700">{milestone.event}</p>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden md:flex items-center">
                    {isLeft ? (
                      <>
                        <div className="w-5/12 text-right pr-8">
                          <div className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 inline-block text-left">
                            <p className="text-gray-700 leading-relaxed">{milestone.event}</p>
                          </div>
                        </div>
                        <div className="w-2/12 flex justify-center relative">
                          <div className="w-12 h-12 bg-law-gold rounded-full flex items-center justify-center shadow-lg z-10">
                            <span className="text-royal-blue font-bold text-sm">{milestone.year}</span>
                          </div>
                        </div>
                        <div className="w-5/12"></div>
                      </>
                    ) : (
                      <>
                        <div className="w-5/12"></div>
                        <div className="w-2/12 flex justify-center relative">
                          <div className="w-12 h-12 bg-royal-blue rounded-full flex items-center justify-center shadow-lg z-10">
                            <span className="text-law-gold font-bold text-sm">{milestone.year}</span>
                          </div>
                        </div>
                        <div className="w-5/12 pl-8">
                          <div className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 inline-block">
                            <p className="text-gray-700 leading-relaxed">{milestone.event}</p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: "#D4AE36" }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-royal-blue mb-6">
            Be Part of Our Story
          </h2>
          <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
            Let us help you navigate your legal challenges. Contact us today to get started.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-royal-blue hover:bg-royal-blue/90 text-white font-semibold px-8 py-4 text-lg"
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

export default OurJourney;

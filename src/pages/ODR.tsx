import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  Scale,
  Handshake,
  Briefcase,
  Building2,
  Monitor,
  Cpu,
  ArrowRight,
  CheckCircle,
  MessageSquare,
  Clock,
  Shield,
  ChevronDown,
} from "lucide-react";
import { odrServices, odrProcess } from "@/data/odr-services";

const iconMap: Record<string, React.ElementType> = {
  Users,
  Scale,
  Handshake,
  Briefcase,
  Building2,
  Monitor,
  Cpu,
};

const ODR = () => {
  const faqItems = [
    {
      q: "What is Online Dispute Resolution (ODR)?",
      a: "ODR uses technology to facilitate the resolution of disputes between parties, primarily through online mediation, arbitration, and negotiation processes.",
    },
    {
      q: "Is ODR legally binding?",
      a: "Online arbitration can result in legally binding and enforceable awards, similar to traditional arbitration. Mediation results in a settlement agreement when both parties agree.",
    },
    {
      q: "What types of disputes are suitable for ODR?",
      a: "ODR is suitable for commercial disputes, B2B conflicts, consumer complaints, contractual disagreements, and many other civil matters.",
    },
    {
      q: "How long does the ODR process take?",
      a: "[Timeframe details to be confirmed by firm]",
    },
    {
      q: "What technology infrastructure is required?",
      a: "Participants typically need a stable internet connection and a device with video/audio capabilities. Our team will guide you through the setup.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative py-32 flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, #1b0738 0%, #2d1059 50%, #1b0738 100%)",
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <p className="text-law-gold text-sm font-semibold tracking-wider uppercase mb-4">
            Samvidhi Legal Solutions LLP
          </p>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            Online Dispute <span className="text-law-gold">Resolution</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Efficient, accessible, and technology-enabled dispute resolution services.
            Resolve conflicts from anywhere, without the delays of traditional litigation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-law-gold hover:bg-law-gold/90 text-royal-blue font-semibold px-8 py-4 text-lg"
            >
              <Link to="/contact">Book a Consultation</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white bg-transparent hover:bg-white hover:text-[#1B0738] font-semibold px-8 py-4 text-lg"
            >
              <a href="#odr-services">Explore Services <ChevronDown className="ml-2 w-5 h-5" /></a>
            </Button>
          </div>
          <div className="flex items-center justify-center mt-8 text-sm text-gray-400">
            <Link to="/" className="hover:text-law-gold transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/practices" className="hover:text-law-gold transition-colors">Our Practices</Link>
            <span className="mx-2">/</span>
            <span className="text-law-gold">ODR</span>
          </div>
        </div>
      </section>

      {/* Stats / Trust Section */}
      <section className="py-12" style={{ backgroundColor: "#D4AE36" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Shield, label: "Secure & Confidential", value: "100%" },
              { icon: Clock, label: "Faster Resolution", value: "Efficient" },
              { icon: Scale, label: "Enforceable Outcomes", value: "Binding" },
              { icon: Monitor, label: "Fully Online", value: "Remote" },
            ].map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-14 h-14 bg-royal-blue rounded-full flex items-center justify-center mb-3">
                  <stat.icon className="w-7 h-7 text-law-gold" />
                </div>
                <h3 className="text-2xl font-bold text-royal-blue mb-1">{stat.value}</h3>
                <p className="text-gray-700 font-medium text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="odr-services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-royal-blue mb-6">Our ODR Services</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We offer a range of online dispute resolution services designed to provide
              efficient, cost-effective, and fair outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {odrServices.map((service) => {
              const IconComponent = iconMap[service.icon] || Scale;
              return (
                <Card
                  key={service.id}
                  className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <CardContent className="p-8">
                    <div className="flex justify-center mb-6">
                      <div className="w-16 h-16 bg-royal-blue rounded-full flex items-center justify-center group-hover:bg-law-gold transition-colors duration-300">
                        <IconComponent className="w-8 h-8 text-law-gold group-hover:text-royal-blue transition-colors duration-300" />
                      </div>
                    </div>
                    <h3 className="text-xl font-serif font-semibold text-royal-blue mb-3 text-center">
                      {service.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4 text-center">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-law-gold mr-2 mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 text-center">
                      <Link
                        to="/contact"
                        className="text-law-gold text-sm font-medium hover:underline inline-flex items-center"
                      >
                        Enquire Now <ArrowRight className="ml-1 w-3 h-3" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-royal-blue mb-6">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our ODR process is designed to be simple, efficient, and accessible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {odrProcess.map((step) => (
              <div key={step.step} className="text-center relative">
                <div className="w-16 h-16 bg-royal-blue rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-law-gold font-bold text-2xl">{step.step}</span>
                </div>
                <h3 className="text-lg font-serif font-semibold text-royal-blue mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold text-royal-blue mb-6">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-6">
              {faqItems.map((faq, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200"
                >
                  <h4 className="font-semibold text-royal-blue mb-2">{faq.q}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gray-500 text-xs leading-relaxed italic">
              Disclaimer: Samvidhi Legal Solutions LLP provides ODR services as part of its legal
              practice. The firm does not operate as an independent ODR platform or arbitral/mediation
              institution unless independently established.
            </p>
          </div>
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
          <div className="flex justify-center mb-6">
            <MessageSquare className="w-12 h-12 text-law-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
            Ready to Resolve Your Dispute?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Get in touch with our ODR team for a consultation. We'll assess your case
            and recommend the most suitable resolution method.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-law-gold hover:bg-law-gold/90 text-royal-blue font-semibold px-8 py-4 text-lg"
          >
            <Link to="/contact">
              Book a Consultation <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ODR;

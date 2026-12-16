import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      lines: ["Samvidhi Legal Solutions LLP", "Gautam Buddha Nagar (Noida), Uttar Pradesh", "India"],
    },
    {
      icon: Phone,
      title: "Call Us",
      lines: ["+91 94243 15606"],
    },
    {
      icon: Mail,
      title: "Email Us",
      lines: ["samvidhilegalsolutionsllp@gmail.com"],
    },
    {
      icon: Clock,
      title: "Working Hours",
      lines: ["Mon-Fri: 9:00 AM - [Closing time TBC]", "Sat-Sun: By Appointment Only"],
    },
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
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Get in touch with our legal team. We're here to help you with your legal needs.
          </p>
          <div className="flex items-center justify-center mt-6 text-sm text-gray-400">
            <Link to="/" className="hover:text-law-gold transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-law-gold">Contact</span>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    <div className="w-14 h-14 bg-royal-blue rounded-full flex items-center justify-center">
                      <info.icon className="w-7 h-7 text-law-gold" />
                    </div>
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-royal-blue mb-3">
                    {info.title}
                  </h3>
                  {info.lines.map((line, lIndex) => (
                    <p key={lIndex} className="text-gray-600 text-sm">
                      {line}
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-serif font-bold text-royal-blue mb-4">
                  Send Us a Message
                </h2>
                <p className="text-gray-600">
                  Fill out the form below and our team will get back to you within 24 hours.
                </p>
              </div>

              <ContactForm />
            </div>

            {/* Right Column - Info */}
            <div className="space-y-8">
              <Card className="border-0 shadow-xl overflow-hidden">
                <div className="bg-royal-blue p-8 text-white">
                  <div className="flex items-center mb-4">
                    <MessageSquare className="w-8 h-8 text-law-gold mr-3" />
                    <h3 className="text-2xl font-serif font-bold">Legal Assistance</h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    Reach out to us to discuss your legal needs. Our advocates will assess your case and provide you with an honest evaluation and the best course of action.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-law-gold rounded-full mr-3"></div>
                      <span className="text-gray-300">No obligation initial discussion</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-law-gold rounded-full mr-3"></div>
                      <span className="text-gray-300">Confidential discussion of your case</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-law-gold rounded-full mr-3"></div>
                      <span className="text-gray-300">Expert legal opinion and strategy</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-law-gold rounded-full mr-3"></div>
                      <span className="text-gray-300">Transparent fee structure discussion</span>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-0 shadow-xl">
                <CardContent className="p-8">
                  <h3 className="text-xl font-serif font-bold text-royal-blue mb-4">
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-4">
                    {[
                      {
                        q: "How long does a consultation take?",
                        a: "Our initial consultations typically last 30-45 minutes, during which we discuss your case and provide preliminary advice.",
                      },
                      {
                        q: "What documents should I bring?",
                        a: "Bring any relevant documents related to your case — agreements, notices, court orders, or correspondence.",
                      },
                      {
                        q: "Do you offer online consultations?",
                        a: "Yes, we offer consultations via phone call and video call for clients who cannot visit our office in person.",
                      },
                    ].map((faq, index) => (
                      <div key={index} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                        <p className="font-semibold text-royal-blue mb-1">{faq.q}</p>
                        <p className="text-gray-600 text-sm">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-gray-100">
        <div className="w-full h-96">
          <iframe
            title="Samvidhi Legal Solutions Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d225329.37509147027!2d77.2588469!3d28.5272803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5a43173357b%3A0x37ffce30c87cc03f!2sNoida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
};

export default Contact;

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CreditCard, Shield, Clock, ArrowRight, AlertCircle } from "lucide-react";

const Payment = () => {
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
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Online Payment</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Secure and convenient online payment for legal services.
          </p>
          <div className="flex items-center justify-center mt-6 text-sm text-gray-400">
            <Link to="/" className="hover:text-law-gold transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-law-gold">Payment</span>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                <CreditCard className="w-12 h-12 text-royal-blue" />
              </div>
            </div>
            <h2 className="text-3xl font-serif font-bold text-royal-blue mb-6">
              Online Payment Coming Soon
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              We are in the process of integrating a secure online payment gateway to make
              it easier for you to process payments for our legal services. This feature
              will be available soon.
            </p>

            <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg mb-8 text-left">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-amber-700 text-sm">
                Payment provider is pending approval. Online payment processing is not yet active.
                Please contact us directly for payment arrangements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                {
                  icon: Shield,
                  title: "Secure Processing",
                  desc: "All transactions will be encrypted and processed securely.",
                },
                {
                  icon: CreditCard,
                  title: "Multiple Methods",
                  desc: "Support for cards, UPI, net banking, and digital wallets.",
                },
                {
                  icon: Clock,
                  title: "Instant Confirmation",
                  desc: "Receive immediate payment confirmations and receipts.",
                },
              ].map((feature, index) => (
                <Card key={index} className="border-0 shadow-md">
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center mb-4">
                      <div className="w-12 h-12 bg-royal-blue rounded-full flex items-center justify-center">
                        <feature.icon className="w-6 h-6 text-law-gold" />
                      </div>
                    </div>
                    <h3 className="font-serif font-semibold text-royal-blue mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Placeholder Payment Form (Disabled) */}
            <Card className="border-0 shadow-lg max-w-md mx-auto">
              <CardContent className="p-8">
                <h3 className="text-xl font-serif font-bold text-royal-blue mb-6 text-center">
                  Payment Form
                </h3>
                <div className="space-y-4 opacity-50 pointer-events-none">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Amount (INR)</label>
                    <input
                      type="text"
                      disabled
                      placeholder="Enter amount"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Reference / Invoice No.</label>
                    <input
                      type="text"
                      disabled
                      placeholder="Enter reference number"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      disabled
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      disabled
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50"
                    />
                  </div>
                  <Button
                    disabled
                    className="w-full bg-gray-400 text-white font-semibold py-4"
                  >
                    <CreditCard className="mr-2 w-5 h-5" />
                    Pay Now (Coming Soon)
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="mt-12">
              <p className="text-gray-600 mb-4">In the meantime, please contact us directly:</p>
              <Button
                asChild
                size="lg"
                className="bg-law-gold hover:bg-law-gold/90 text-royal-blue font-semibold px-8 py-4"
              >
                <Link to="/contact">
                  Contact Us <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Payment;

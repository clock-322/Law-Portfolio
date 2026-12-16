import React, { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";

import Layout from "./components/Layout";
import DisclaimerModal from "./components/DisclaimerModal";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Attorneys from "./pages/Attorneys";
import Testimonials from "./pages/Testimonials";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import PracticeGuide from "./pages/PracticeGuide";
import Practices from "./pages/Practices";
import ODR from "./pages/ODR";
import Industries from "./pages/Industries";
import OurJourney from "./pages/OurJourney";
import Payment from "./pages/Payment";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <DisclaimerModal />
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/practices" element={<Practices />} />
              <Route path="/odr" element={<ODR />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/our-journey" element={<OurJourney />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/payment" element={<Payment />} />
              {/* Legacy routes — preserved for backward compatibility */}
              <Route path="/services" element={<Navigate to="/practices" replace />} />
              <Route path="/attorneys" element={<Attorneys />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/practice-guide" element={<PracticeGuide />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

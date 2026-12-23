import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Categories from "./components/Categories";
import WhyUs from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import VisitUs from "./components/VisitUs";
import Footer from "./components/Footer";
import StickyCTA from "./components/StickyCTA";
import Loading from "./components/Loading";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Loader duration — adjust as you like
    const timer = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  // Lock scroll while loading
  useEffect(() => {
    document.body.style.overflow = isLoading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loading key="loader" />
        ) : (
          <div key="page">
            <Header />
            <main>
              <Hero />
              {/* <TrustBar /> */}
              <Categories />
              <WhyUs />
              <Testimonials />
              <Faq />
              <VisitUs />
            </main>
            <Footer />
            <StickyCTA />
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

import Header from "./components/Header";
import Hero from "./components/Hero.jsx";
import TrustBar from "./components/TrustBar";
import Categories from "./components/Categories";
import WhyUs from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import VisitUs from "./components/VisitUs";
import Footer from "./components/Footer";
import StickyCTA from "./components/StickyCTA.jsx";
import Faq from "./components/Faq.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Categories />
        <WhyUs />
        <Testimonials />
        <Faq />
        <VisitUs />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}

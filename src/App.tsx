import Navbar from "./components/Navbar";
import PortfolioHero from "./components/PortfolioHero";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import ServicesSection from "./components/Servicesection";
import TestimonialsSection from "./components/TestimonialSection";
import CTABanner from "./components/Ctabanner";
import ContactSection from "./components/Contactsection";

export default function App() {
  return (
    <div style={{ background: "#09090b" }}>
      <Navbar />
      <div id="home">
        <PortfolioHero />
      </div>
      <CTABanner />
      <AboutSection />
      <ServicesSection />
      {/* <TechStackSection /> */}
      <ProjectsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

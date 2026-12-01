import Navbar from '@/components/Navbar';
import HeroScrollAnimation from '@/components/ui/hero-scroll-animation';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import CTASection from '@/components/CTASection';
import GaleryCarroussel from '@/components/GaleryCaroussel';
import Footer from '@/components/Footer';
import SelectionProcessSection from '@/components/SelectionProcessSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroScrollAnimation />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <GaleryCarroussel />
      <SelectionProcessSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;

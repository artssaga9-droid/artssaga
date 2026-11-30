import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import type { GalleryProject, ServiceCategoryId } from './data/workshopData';

function mapGalleryCategoryToServiceId(
  category: GalleryProject['category'],
): ServiceCategoryId {
  switch (category) {
    case 'Vehicle Stickers':
      return 'vehicle-stickers';
    case 'Shop Signage':
      return 'shop-branding';
    case 'Custom Stickers & Prints':
      return 'custom-vinyl';
  }
}

export default function App() {
  const [selectedService, setSelectedService] =
    useState<ServiceCategoryId>('vehicle-stickers');
  const [specNote, setSpecNote] = useState<string>('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectOfferingForQuote = (
    serviceId: ServiceCategoryId,
    option: string,
    customNote: string,
  ) => {
    setSelectedService(serviceId);
    setSpecNote(`Preferred finish/option: ${option}. (${customNote})`);
    scrollToContact();
  };

  const handleRequestSimilarProject = (project: GalleryProject) => {
    setSelectedService(mapGalleryCategoryToServiceId(project.category));
    setSpecNote(
      `Similar to "${project.title}" (${project.materialSpec}, ${project.finishSpec}).`,
    );
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0B0B0C]">
      <Navbar onRequestQuote={scrollToContact} />
      <main>
        <HeroSection onRequestQuote={scrollToContact} />
        <ServicesSection onSelectOfferingForQuote={handleSelectOfferingForQuote} />
        <GallerySection onRequestSimilarProject={handleRequestSimilarProject} />
        <AboutSection />
        <ContactSection
          preselectedService={selectedService}
          preselectedSpecNote={specNote}
        />
      </main>
      <Footer />
    </div>
  );
}

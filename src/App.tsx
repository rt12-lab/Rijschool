import { useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PackagesSection } from './components/PackagesSection';
import { ProeflesFormSection } from './components/ProeflesFormSection';
import { ReviewsAndFaqSection } from './components/ReviewsAndFaqSection';
import { TrustBar } from './components/TrustBar';
import type { TransmissionType } from './utils/booking';

export default function App() {
  const [transmission, setTransmission] = useState<TransmissionType>('schakel');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('compleet');

  const handleSelectPackageForForm = (packageId: string) => {
    setSelectedPackageId(packageId);
    const formSection = document.getElementById('proefles');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <PackagesSection
          transmission={transmission}
          onTransmissionChange={setTransmission}
          selectedPackageId={selectedPackageId}
          onSelectPackageForForm={handleSelectPackageForForm}
        />
        <HowItWorksSection />
        <ReviewsAndFaqSection />
        <ProeflesFormSection
          transmission={transmission}
          onTransmissionChange={setTransmission}
          selectedPackageId={selectedPackageId}
          onPackageChange={setSelectedPackageId}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

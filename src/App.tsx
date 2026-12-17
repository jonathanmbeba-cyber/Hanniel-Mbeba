import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { FleetModelsSection } from './components/FleetModelsSection';
import { VisionSection } from './components/VisionSection';
import { RoadmapSection } from './components/RoadmapSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedQuoteTopic, setSelectedQuoteTopic] = useState('');

  const scrollToQuote = (topic?: string) => {
    if (topic) {
      setSelectedQuoteTopic(topic);
    }
    const target = document.getElementById('quote');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header onRequestQuote={() => scrollToQuote()} />

      <main className="flex-1">
        <Hero onRequestQuote={() => scrollToQuote()} />
        <ServicesSection
          onSelectServiceForQuote={(serviceTitle) => scrollToQuote(serviceTitle)}
        />
        <FleetModelsSection
          onRequestProgramQuote={(programTitle) => scrollToQuote(programTitle)}
        />
        <VisionSection />
        <RoadmapSection />
        <InquirySection preselectedTopic={selectedQuoteTopic} />
      </main>

      <Footer />
    </div>
  );
}

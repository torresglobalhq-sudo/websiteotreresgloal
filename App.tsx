
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Niche from './components/Niche';
import About from './components/About';
import Services from './components/Services';
import PerformanceContract from './components/PerformanceContract';
import Pricing from './components/Pricing';
import Challenge from './components/Challenge';
import AiStrategyGenerator from './components/AiStrategyGenerator';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import WhatsAppButton from './components/WhatsAppButton';
import GeometricField from './components/GeometricField';
import ScrollProgress from './components/ScrollProgress';
import TermsModal from './components/TermsModal';

function App() {
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans overflow-x-hidden">
      {/* Fondo Interactivo de Red Neuronal */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <GeometricField />
      </div>

      <ScrollProgress />
      <Header />
      
      <main className="relative z-10">
        <section id="inicio">
          <Hero />
        </section>

        <section id="manifesto">
          <Manifesto />
        </section>

        <section id="niche">
          <Niche />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="services">
          <Services />
        </section>

        <section id="performance">
          <PerformanceContract />
        </section>

        <section id="pricing">
          <Pricing 
            onOpenTerms={() => setIsTermsOpen(true)} 
            onSelectPlan={(plan) => setSelectedPlan(plan)}
          />
        </section>

        <section id="challenge">
          <Challenge />
        </section>

        <section id="ai-tool">
          <AiStrategyGenerator />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer onOpenTerms={() => setIsTermsOpen(true)} />
      
      {/* Modal de Términos */}
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />

      {/* Soporte y Contacto Directo */}
      <WhatsAppButton />
      <ChatBot activePlan={selectedPlan} onClearPlan={() => setSelectedPlan(null)} />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        body {
          background-color: #000;
          animation: fadeIn 1.5s ease-out forwards;
        }
        /* Interactividad inmersiva global */
        .interactive {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .interactive:hover {
          letter-spacing: 0.1em;
          filter: drop-shadow(0 0 8px rgba(255,255,255,0.3));
        }
      `}</style>
    </div>
  );
}

export default App;

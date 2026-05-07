import { useState } from 'react';
import { Camera } from 'lucide-react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Tagline from './components/Tagline';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import ServiceAreas from './components/ServiceAreas';
import QuoteForm from './components/QuoteForm';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import ImageManager from './components/ImageManager';
import { useSiteImages } from './hooks/useSiteImages';

export default function App() {
  const { get, refresh } = useSiteImages();
  const [showManager, setShowManager] = useState(false);

  const pairs = [
    { before: get('ba_before_1'), after: get('ba_after_1'), label: 'House Exterior Washing' },
    { before: get('ba_before_2'), after: get('ba_after_2'), label: 'Deck Cleaning & Restoration' },
    { before: get('ba_before_3'), after: get('ba_after_3'), label: 'Driveway Concrete Cleaning' },
  ];

  const gridImages = [
    get('grid_1'),
    get('grid_2'),
    get('grid_3'),
    get('grid_4'),
  ];

  return (
    <div className="min-h-screen font-sans">
      <Nav />
      <Hero heroImage={get('hero')} />
      <TrustBar />
      <About mainImage={get('about_main')} thumbImage={get('about_thumb')} />
      <Tagline />
      <Services />
      <WhyUs />
      <Process />
      <Gallery pairs={pairs} gridImages={gridImages} />
      <Reviews />
      <ServiceAreas />
      <QuoteForm />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingCTA />

      {/* Floating Photo Manager button */}
      <button
        onClick={() => setShowManager(true)}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-brand-black text-white text-sm font-semibold px-4 py-3 rounded-full shadow-2xl hover:bg-gray-800 transition-all duration-200 hover:-translate-y-0.5 border border-white/10"
        title="Manage site photos"
      >
        <Camera size={16} />
        <span className="hidden sm:inline">Manage Photos</span>
      </button>

      {showManager && (
        <ImageManager
          onClose={() => setShowManager(false)}
          onRefresh={refresh}
        />
      )}
    </div>
  );
}

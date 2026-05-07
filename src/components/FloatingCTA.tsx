import { useState, useEffect } from 'react';
import { Phone, X } from 'lucide-react';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 400 && !dismissed) setVisible(true);
      else if (window.scrollY <= 400) setVisible(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dismissed]);

  if (!visible || dismissed) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <button
        onClick={() => setDismissed(true)}
        className="w-7 h-7 bg-gray-700 text-white rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors shadow-lg"
      >
        <X size={12} />
      </button>
      <a
        href="tel:5172406865"
        className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-3.5 rounded-full shadow-2xl shadow-green-900/30 transition-all duration-200 hover:-translate-y-0.5"
      >
        <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center">
          <Phone size={14} className="animate-pulse-slow" />
        </div>
        <div className="text-left">
          <div className="text-xs text-green-200 leading-none">Call Us Free</div>
          <div className="text-sm leading-tight">517-240-6865</div>
        </div>
      </a>
    </div>
  );
}

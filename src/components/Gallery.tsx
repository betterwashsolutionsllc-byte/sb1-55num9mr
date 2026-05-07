import { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BeforeAfterPair {
  before: string;
  after: string;
  label: string;
}

interface Props {
  pairs: BeforeAfterPair[];
  gridImages: string[];
}

function BeforeAfterSlider({ before, after, label }: BeforeAfterPair) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePos = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPos((x / rect.width) * 100);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      updatePos(clientX);
    };
    const onUp = () => { dragging.current = false; };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove as EventListener);
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove as EventListener);
      window.removeEventListener('touchend', onUp);
    };
  }, [updatePos]);

  return (
    <div className="rounded-2xl overflow-hidden shadow-xl">
      <div
        ref={containerRef}
        className="ba-container aspect-[4/3] relative"
        onMouseDown={(e) => { dragging.current = true; updatePos(e.clientX); }}
        onTouchStart={(e) => { dragging.current = true; updatePos(e.touches[0].clientX); }}
      >
        <img src={before} alt="Before" className="w-full h-full object-cover" />
        <div className="absolute top-3 left-3 bg-black/60 text-white text-xs font-bold px-3 py-1.5 rounded-full z-10 pointer-events-none">
          BEFORE
        </div>
        <div className="ba-after" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={after} alt="After" className="w-full h-full object-cover" />
          <div className="absolute top-3 right-3 bg-brand-blue text-white text-xs font-bold px-3 py-1.5 rounded-full z-10 pointer-events-none">
            AFTER
          </div>
        </div>
        <div className="ba-divider" style={{ left: `${pos}%` }}>
          <div className="ba-handle">
            <div className="flex items-center gap-0.5 text-brand-blue">
              <ChevronLeft size={12} />
              <ChevronRight size={12} />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white px-4 py-3">
        <p className="font-semibold text-brand-black text-sm">{label}</p>
        <p className="text-gray-400 text-xs mt-0.5">Drag slider to compare</p>
      </div>
    </div>
  );
}

const DEFAULT_LABELS = [
  'House Exterior Washing',
  'Deck Cleaning & Restoration',
  'Driveway Concrete Cleaning',
];

export default function Gallery({ pairs, gridImages }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <div className="text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
            Before &amp; After Results
          </div>
          <h2 className="section-title">
            See the <span className="text-gradient">Difference</span> We Make
          </h2>
          <p className="section-subtitle mx-auto">
            Real results from real Michigan properties. Drag the slider on each image to see the transformation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pairs.map((pair, i) => (
            <div key={i} className="animate-on-scroll" style={{ transitionDelay: `${i * 0.1}s` }}>
              <BeforeAfterSlider
                before={pair.before}
                after={pair.after}
                label={DEFAULT_LABELS[i] ?? `Result ${i + 1}`}
              />
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 animate-on-scroll">
          {gridImages.map((src, i) => (
            <div key={i} className="rounded-2xl overflow-hidden aspect-[4/3] shadow-md hover:shadow-xl transition-shadow duration-300">
              <img
                src={src}
                alt={`Gallery photo ${i + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

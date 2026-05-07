import { useEffect, useRef } from 'react';
import { Droplets, Phone } from 'lucide-react';

export default function Tagline() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.2 }
    );
    ref.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 bg-white overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-on-scroll text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-2xl mb-6">
            <Droplets size={30} className="text-brand-blue" />
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-brand-black leading-tight mb-6">
            We don't cut corners
            <br />
            <span className="text-gradient">— we wash them.</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            From the front door to the back fence, every inch of your property gets our full attention.
            That's the Better Wash promise — thorough, professional, and done right the first time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-base px-8 py-4"
            >
              Get Your Free Quote
            </button>
            <a href="tel:5172406865" className="btn-outline bg-brand-blue text-white border-brand-blue hover:bg-brand-blue-dark hover:border-brand-blue-dark text-base px-8 py-4">
              <Phone size={18} />
              517-240-6865
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-on-scroll">
          {[
            { number: '500+', label: 'Properties Cleaned', sub: 'Across Mid-Michigan' },
            { number: '10+', label: 'Years in Business', sub: 'Since 2014' },
            { number: '5.0★', label: 'Google Rating', sub: '100+ Reviews' },
            { number: '100%', label: 'Satisfaction Rate', sub: 'Guaranteed' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-black text-4xl text-brand-blue mb-1">{stat.number}</div>
              <div className="font-bold text-brand-black text-sm">{stat.label}</div>
              <div className="text-gray-400 text-xs mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { CheckCircle, Droplets } from 'lucide-react';

const benefits = [
  'Eco-friendly, biodegradable cleaning solutions',
  'Soft wash technology protects delicate surfaces',
  'No subcontractors — our own trained crew every time',
  'We protect your landscaping and property',
  'Detailed job site cleanup after every service',
  'Free, no-pressure estimates within 24 hours',
];

interface Props {
  mainImage: string;
  thumbImage: string;
}

export default function About({ mainImage, thumbImage }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    );
    ref.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <div className="animate-on-scroll relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src={mainImage}
                alt="Pressure washing a home exterior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-36 rounded-2xl overflow-hidden border-4 border-white shadow-xl hidden sm:block">
              <img
                src={thumbImage}
                alt="Clean driveway after pressure washing"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Tagline card */}
            <div className="absolute -top-6 -left-4 bg-brand-blue text-white rounded-2xl px-5 py-4 shadow-xl hidden sm:block">
              <div className="flex items-center gap-2">
                <Droplets size={20} className="text-blue-300" />
                <span className="font-display font-bold text-sm leading-tight">
                  We don't cut corners<br />— we wash them.
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="animate-on-scroll" style={{ transitionDelay: '0.15s' }}>
            <div className="text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
              About Better Wash Solutions
            </div>
            <h2 className="section-title mb-6">
              Michigan's Premier<br />
              <span className="text-gradient">Exterior Cleaning</span> Company
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Based right here in Jackson, Michigan, Better Wash Solutions has been restoring
              curb appeal and protecting properties throughout the Lansing metro area for over a
              decade. We combine professional-grade equipment with meticulous attention to detail
              to deliver results that speak for themselves.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Unlike many companies that rush through jobs, we take the time to properly assess
              every surface and apply the correct technique — whether that's high-pressure washing
              for concrete or gentle soft washing for siding and roofs. Your property is treated
              with the same care as our own.
            </p>

            <ul className="space-y-3 mb-8">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-brand-blue flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">{b}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              Get Your Free Estimate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

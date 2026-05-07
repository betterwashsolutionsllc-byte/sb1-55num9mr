import { useEffect, useRef } from 'react';
import { Home, Droplets, Grid3x3 as Grid3X3, Trees, Layers, Fence, Cloud, AlignVerticalJustifyStart, Building2, Sparkles } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'House Washing',
    description: 'Full exterior house washing using low-pressure soft wash techniques that safely remove dirt, algae, mold, and mildew from siding, brick, and more.',
    tag: 'Most Popular',
    href: '#house-washing',
  },
  {
    icon: Droplets,
    title: 'Soft Washing',
    description: 'Gentle yet effective soft washing that eliminates biological growth without risking damage to delicate surfaces like painted wood, stucco, and vinyl.',
    tag: null,
    href: '#services',
  },
  {
    icon: Grid3X3,
    title: 'Concrete Cleaning',
    description: 'High-pressure concrete cleaning for driveways, sidewalks, patios, and pool decks that removes deep staining, oil, and grime to restore original appearance.',
    tag: null,
    href: '#concrete',
  },
  {
    icon: Trees,
    title: 'Deck Cleaning',
    description: 'Thorough deck cleaning that prepares wood and composite surfaces by removing discoloration, mildew, and old finishes before sealing or staining.',
    tag: null,
    href: '#deck-restoration',
  },
  {
    icon: Layers,
    title: 'Deck Sanding & Staining',
    description: 'Complete deck restoration — professional sanding to smooth aged wood followed by premium stain application for long-lasting protection and beauty.',
    tag: 'Premium',
    href: '#deck-restoration',
  },
  {
    icon: Fence,
    title: 'Fence Cleaning',
    description: 'Wood, vinyl, and metal fence cleaning to remove weather stains, green algae, and pollution build-up, extending the life and improving curb appeal.',
    tag: null,
    href: '#services',
  },
  {
    icon: Cloud,
    title: 'Roof Washing',
    description: 'Safe, low-pressure roof washing using ARMA-approved soft wash methods to eliminate black streaks (Gloeocapsa magma), moss, and lichen without voiding your warranty.',
    tag: null,
    href: '#roof',
  },
  {
    icon: AlignVerticalJustifyStart,
    title: 'Gutter Brightening',
    description: 'Professional gutter face brightening that removes the black streaks and oxidation from the outside of gutters, restoring their bright white finish.',
    tag: null,
    href: '#services',
  },
  {
    icon: Building2,
    title: 'Commercial Cleaning',
    description: 'Full-scale commercial exterior cleaning for storefronts, warehouses, parking lots, and multi-unit properties. Flexible scheduling including nights and weekends.',
    tag: 'Commercial',
    href: '#commercial',
  },
];

export default function Services() {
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
    <section id="services" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <div className="text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
            Our Services
          </div>
          <h2 className="section-title">
            Everything Your Property<br />
            <span className="text-gradient">Needs to Shine</span>
          </h2>
          <p className="section-subtitle mx-auto">
            From soft washing delicate roofs to blasting years of grime off concrete, we have
            the right technique and equipment for every surface in Jackson, Lansing, and beyond.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="animate-on-scroll service-card group"
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-brand-blue transition-colors duration-300">
                  <service.icon size={22} className="text-brand-blue group-hover:text-white transition-colors duration-300" />
                </div>
                {service.tag && (
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-blue text-white">
                    {service.tag}
                  </span>
                )}
              </div>
              <h3 className="font-display font-bold text-xl text-brand-black mb-2">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <button
                onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-brand-blue font-semibold text-sm flex items-center gap-1.5 hover:gap-3 transition-all duration-200"
              >
                Get a Quote
                <span>→</span>
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center animate-on-scroll">
          <div className="inline-flex items-center gap-3 bg-brand-blue/5 border border-brand-blue/20 rounded-2xl px-8 py-5">
            <Sparkles size={20} className="text-brand-blue" />
            <span className="text-gray-700">
              Not sure which service you need?
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-brand-blue font-semibold ml-1 hover:underline"
              >
                Contact us for a free consultation.
              </button>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

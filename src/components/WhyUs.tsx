import { useEffect, useRef } from 'react';
import { Shield, Leaf, Users, DollarSign, Clock, Star } from 'lucide-react';

const reasons = [
  {
    icon: Shield,
    title: 'Fully Insured & Licensed',
    desc: 'Carry full liability insurance on every job. Your property is protected — no exceptions.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Solutions',
    desc: 'Biodegradable, plant-safe cleaning agents that protect your lawn, garden, and watershed.',
  },
  {
    icon: Users,
    title: 'No Subcontractors',
    desc: 'Our own trained crew on every project. Consistent quality you can count on every visit.',
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    desc: 'Upfront quotes with no hidden fees. You know exactly what you\'re paying before work begins.',
  },
  {
    icon: Clock,
    title: 'Reliable & On Time',
    desc: 'We show up when we say we will. No no-shows, no excuses — just professional service.',
  },
  {
    icon: Star,
    title: '100% Satisfaction',
    desc: 'If you\'re not happy, we make it right. Period. Your satisfaction is our reputation.',
  },
];

export default function WhyUs() {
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
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <div className="text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
            Why Choose Us
          </div>
          <h2 className="section-title">
            The Better Wash<br />
            <span className="text-gradient">Difference</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Hundreds of Michigan homeowners trust us because we do things the right way — not the fast way.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="animate-on-scroll flex gap-4"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-brand-blue rounded-xl flex items-center justify-center flex-shrink-0 mt-1 shadow-lg shadow-blue-900/20">
                <r.icon size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-brand-black mb-1.5">{r.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

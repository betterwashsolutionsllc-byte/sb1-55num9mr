import { useState, useEffect, useRef } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'What is soft washing and how is it different from pressure washing?',
    a: 'Soft washing uses low water pressure combined with specially formulated cleaning solutions to kill and remove organic growth like algae, mold, mildew, and lichen. Pressure washing uses high-pressure water to blast away dirt. We use soft washing on delicate surfaces like roofs, painted wood, and older siding where high pressure could cause damage. Pressure washing is reserved for hard surfaces like concrete and brick.',
  },
  {
    q: 'How long does a typical house washing take?',
    a: 'Most residential house washings take between 2 to 4 hours depending on the size of the home and the amount of buildup. We always provide an estimated time frame before starting. We also factor in time to properly protect your landscaping, windows, and exterior fixtures.',
  },
  {
    q: 'Will pressure washing damage my landscaping or plants?',
    a: 'We take great care to protect your landscaping before every job. We pre-wet and post-rinse all plants and grass near the work area, and we use biodegradable, plant-safe cleaning solutions. In over 10 years of operation, we have never damaged a customer\'s landscaping.',
  },
  {
    q: 'How often should I have my house washed?',
    a: 'We recommend a professional house washing every 1 to 2 years for most Michigan homes. Homes with heavy shade, near bodies of water, or in areas with high humidity may benefit from annual cleaning due to faster algae and mold growth.',
  },
  {
    q: 'Do I need to be home during the service?',
    a: 'You don\'t need to be home, but we ask that all outdoor furniture, pets, and vehicles be moved away from the work area. We\'ll always confirm arrangements with you ahead of time and will contact you when the job is complete.',
  },
  {
    q: 'Is roof washing safe for my shingles?',
    a: 'Yes — we use only ARMA-approved (Asphalt Roofing Manufacturers Association) soft wash methods for all roof cleaning. High-pressure washing on roofs can void manufacturer warranties and damage shingles. Our low-pressure soft wash approach is completely safe and approved by major shingle manufacturers.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We primarily serve Jackson, Lansing, East Lansing, Okemos, Mason, and Eaton Rapids, Michigan. We are willing to travel for larger commercial projects or deck restoration jobs. Call us to check availability in your specific location.',
  },
  {
    q: 'How do I get a price for my project?',
    a: 'The easiest way is to fill out our free quote form on this page or call us directly at 517-240-6865. We\'ll get back to you quickly with pricing. For larger or more complex jobs, we may schedule a free on-site assessment to give you the most accurate quote possible.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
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
    <section id="faq" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16">
          {/* Left */}
          <div className="lg:col-span-2 animate-on-scroll">
            <div className="text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
              FAQ
            </div>
            <h2 className="section-title mb-6">
              Common<br />
              <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              Have a question that's not answered here? We're happy to help. Call us or send a message anytime.
            </p>
            <a href="tel:5172406865" className="btn-primary">
              Call 517-240-6865
            </a>
          </div>

          {/* Accordion */}
          <div className="lg:col-span-3 space-y-3 animate-on-scroll" style={{ transitionDelay: '0.1s' }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`border rounded-2xl overflow-hidden transition-all duration-200 ${open === i ? 'border-brand-blue shadow-md' : 'border-gray-100 hover:border-gray-200'}`}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className={`font-semibold text-sm pr-4 ${open === i ? 'text-brand-blue' : 'text-brand-black'}`}>
                    {faq.q}
                  </span>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${open === i ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {open === i ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>
                <div className={`transition-all duration-300 overflow-hidden ${open === i ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <p className="px-6 pb-5 text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

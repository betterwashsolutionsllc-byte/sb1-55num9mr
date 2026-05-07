import { useEffect, useRef } from 'react';
import { MessageSquare, ClipboardList, Truck, Sparkles, ThumbsUp } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Request a Quote',
    desc: 'Fill out our quick online form or call us directly. We\'ll respond within a few hours with a custom estimate for your property.',
  },
  {
    icon: ClipboardList,
    step: '02',
    title: 'On-Site Assessment',
    desc: 'We visit your property to assess the surfaces, staining, and access points. This ensures an accurate quote and proper preparation.',
  },
  {
    icon: Truck,
    step: '03',
    title: 'Professional Cleaning',
    desc: 'Our trained crew arrives on schedule with professional-grade equipment and eco-friendly solutions. We protect all landscaping and furniture.',
  },
  {
    icon: Sparkles,
    step: '04',
    title: 'Final Inspection',
    desc: 'We walk through the completed job with you to ensure everything meets our high standards and your complete satisfaction.',
  },
  {
    icon: ThumbsUp,
    step: '05',
    title: 'You Love the Results',
    desc: 'Enjoy your freshly cleaned property. Many customers tell us their home looks better than the day they moved in.',
  },
];

export default function Process() {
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
    <section className="py-24 bg-brand-blue" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <div className="text-blue-300 font-semibold text-sm uppercase tracking-widest mb-3">
            Our Process
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
            Simple, Transparent,<br />
            <span className="text-blue-300">Stress-Free</span>
          </h2>
          <p className="text-white/70 text-lg mt-4 max-w-2xl mx-auto">
            Getting your property cleaned has never been easier. Here's exactly what to expect when you hire Better Wash Solutions.
          </p>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-white/10 z-0" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, i) => (
              <div
                key={step.step}
                className="animate-on-scroll text-center"
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <div className="relative inline-flex flex-col items-center">
                  <div className="w-14 h-14 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <step.icon size={24} className="text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {i + 1}
                  </div>
                </div>
                <h3 className="font-display font-bold text-white text-lg mb-2">{step.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

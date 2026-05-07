import { useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const info = [
  {
    icon: Phone,
    label: 'Phone',
    value: '517-240-6865',
    link: 'tel:5172406865',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'betterwashsolutionsllc@gmail.com',
    link: 'mailto:betterwashsolutionsllc@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Service Area',
    value: 'Jackson, MI & Greater Lansing',
    link: null,
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Sat: 7am–7pm',
    link: null,
  },
];

export default function Contact() {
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
    <section id="contact" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll">
          <div className="text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
            Contact Us
          </div>
          <h2 className="section-title">
            Let's Talk About<br />
            <span className="text-gradient">Your Project</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Ready to restore your property? Reach out today for a free, no-pressure estimate.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-on-scroll">
          {info.map(({ icon: Icon, label, value, link }) => (
            <div key={label} className="card text-center">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon size={22} className="text-brand-blue" />
              </div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{label}</div>
              {link ? (
                <a href={link} className="font-semibold text-brand-black hover:text-brand-blue transition-colors text-sm">
                  {value}
                </a>
              ) : (
                <span className="font-semibold text-brand-black text-sm">{value}</span>
              )}
            </div>
          ))}
        </div>

        {/* Big CTA */}
        <div className="mt-12 bg-brand-blue rounded-3xl p-10 text-center animate-on-scroll">
          <h3 className="font-display font-bold text-3xl text-white mb-3">
            Ready to Get Started?
          </h3>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Join hundreds of Michigan homeowners who trust Better Wash Solutions for professional exterior cleaning. Call now or request a free quote online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:5172406865" className="btn-call justify-center">
              <Phone size={18} />
              Call 517-240-6865
            </a>
            <button
              onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline justify-center"
            >
              Get Free Online Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

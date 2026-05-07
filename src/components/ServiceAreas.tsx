import { useEffect, useRef } from 'react';
import { MapPin, Phone } from 'lucide-react';

const areas = [
  { city: 'Jackson', state: 'MI', desc: 'Our home base — serving all of Jackson County with fast turnaround times.' },
  { city: 'Lansing', state: 'MI', desc: 'Full-service pressure washing throughout the Lansing metro area.' },
  { city: 'East Lansing', state: 'MI', desc: 'Expert exterior cleaning for East Lansing homes and businesses.' },
  { city: 'Okemos', state: 'MI', desc: 'Trusted by Okemos homeowners for premium soft wash services.' },
  { city: 'Mason', state: 'MI', desc: 'Serving Mason and surrounding Ingham County neighborhoods.' },
  { city: 'Eaton Rapids', state: 'MI', desc: 'Deck restoration and power washing throughout Eaton County.' },
];

export default function ServiceAreas() {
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
    <section id="service-areas" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="animate-on-scroll">
              <div className="text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
                Service Areas
              </div>
              <h2 className="section-title mb-6">
                Serving <span className="text-gradient">Michigan</span><br />
                From Jackson to Lansing
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Based in Jackson, Michigan, we proudly serve homeowners and businesses throughout
                the greater Lansing area. If you're not sure whether we cover your area, just give
                us a call — we're always happy to travel for larger projects.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {areas.map((area, i) => (
                <div
                  key={area.city}
                  className="animate-on-scroll bg-white rounded-xl p-4 border border-gray-100 hover:border-brand-blue hover:shadow-md transition-all duration-200"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <MapPin size={14} className="text-brand-blue flex-shrink-0" />
                    <span className="font-bold text-brand-black text-sm">{area.city}, {area.state}</span>
                  </div>
                  <p className="text-gray-500 text-xs leading-relaxed">{area.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 animate-on-scroll">
              <p className="text-gray-500 text-sm mb-4">Don't see your city? Call us — we likely cover it.</p>
              <a href="tel:5172406865" className="btn-primary">
                <Phone size={16} />
                Call 517-240-6865
              </a>
            </div>
          </div>

          {/* Service area visual */}
          <div className="animate-on-scroll" style={{ transitionDelay: '0.2s' }}>
            <div className="bg-brand-blue rounded-3xl p-8 shadow-2xl h-full flex flex-col justify-between">
              <div>
                <div className="text-blue-300 font-semibold text-sm uppercase tracking-widest mb-4">
                  Coverage Area
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-2">
                  Mid-Michigan's Trusted<br />Exterior Cleaning Team
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8">
                  We cover a wide radius across mid-Michigan. From Jackson to East Lansing, our crew is ready to restore your property.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {areas.map((area) => (
                  <div key={area.city} className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 flex items-center gap-2">
                    <MapPin size={14} className="text-blue-300 flex-shrink-0" />
                    <span className="text-white font-semibold text-sm">{area.city}, {area.state}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                <div className="text-center">
                  <div className="font-display font-black text-3xl text-white">50+</div>
                  <div className="text-white/50 text-xs">Mile Radius</div>
                </div>
                <div className="w-px h-12 bg-white/20" />
                <div className="text-center">
                  <div className="font-display font-black text-3xl text-white">6+</div>
                  <div className="text-white/50 text-xs">Cities Served</div>
                </div>
                <div className="w-px h-12 bg-white/20" />
                <div className="text-center">
                  <div className="font-display font-black text-3xl text-white">MI</div>
                  <div className="text-white/50 text-xs">Michigan Based</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

const links = {
  Services: [
    'House Washing',
    'Soft Washing',
    'Concrete Cleaning',
    'Deck Restoration',
    'Roof Washing',
    'Gutter Brightening',
    'Commercial Cleaning',
  ],
  'Service Areas': [
    'Jackson, MI',
    'Lansing, MI',
    'East Lansing, MI',
    'Okemos, MI',
    'Mason, MI',
    'Eaton Rapids, MI',
  ],
  Company: [
    'About Us',
    'Gallery',
    'Reviews',
    'FAQ',
    'Free Quote',
    'Contact',
  ],
};

export default function Footer() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center font-display font-black text-white text-sm">
                BW
              </div>
              <div>
                <div className="font-display font-bold text-xl leading-none">Better Wash Solutions</div>
                <div className="text-blue-400 text-xs mt-0.5">Michigan's Exterior Cleaning Pros</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-sm">
              Professional pressure washing, soft washing, and deck restoration serving Jackson, Lansing,
              and the greater mid-Michigan area. Licensed, insured, and highly rated.
            </p>
            <div className="space-y-3 mb-6">
              <a href="tel:5172406865" className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors">
                <Phone size={15} className="text-brand-blue flex-shrink-0" />
                517-240-6865
              </a>
              <a href="mailto:betterwashsolutionsllc@gmail.com" className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors">
                <Mail size={15} className="text-brand-blue flex-shrink-0" />
                betterwashsolutionsllc@gmail.com
              </a>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <MapPin size={15} className="text-brand-blue flex-shrink-0" />
                Jackson, MI — Serving Greater Lansing
              </div>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-brand-blue transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-brand-blue transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-brand-blue transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <div className="font-bold text-sm text-white mb-4">{section}</div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollTo('#services')}
                      className="text-white/50 text-sm hover:text-white transition-colors text-left"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Better Wash Solutions. All rights reserved. Serving Michigan since 2014.
          </p>
          <p className="text-white/30 text-xs">
            Pressure Washing Jackson MI | Deck Restoration Michigan | Soft Washing Lansing MI
          </p>
        </div>
      </div>
    </footer>
  );
}

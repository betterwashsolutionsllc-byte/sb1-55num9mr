import { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  {
    label: 'Services', href: '#services',
    children: [
      { label: 'House Washing', href: '#house-washing' },
      { label: 'Deck Restoration', href: '#deck-restoration' },
      { label: 'Concrete Cleaning', href: '#concrete' },
      { label: 'Roof Washing', href: '#roof' },
      { label: 'Commercial', href: '#commercial' },
    ],
  },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNav('#home')}
            className="flex items-center gap-2 focus:outline-none"
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-display font-black text-base ${scrolled ? 'bg-brand-blue text-white' : 'bg-white text-brand-blue'}`}>
              BW
            </div>
            <div className="text-left">
              <div className={`font-display font-bold text-base leading-none ${scrolled ? 'text-brand-black' : 'text-white'}`}>
                Better Wash
              </div>
              <div className={`text-xs font-medium leading-none mt-0.5 ${scrolled ? 'text-brand-blue' : 'text-blue-200'}`}>
                Solutions
              </div>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`nav-link flex items-center gap-1 ${scrolled ? 'text-gray-700 hover:text-brand-blue' : 'text-white/90 hover:text-white'}`}
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                      {link.children.map((child) => (
                        <button
                          key={child.label}
                          onClick={() => handleNav(child.href)}
                          className="w-full text-left px-5 py-2.5 text-sm text-gray-700 hover:text-brand-blue hover:bg-gray-50 transition-colors"
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className={`nav-link text-sm font-medium transition-colors ${scrolled ? 'text-gray-700 hover:text-brand-blue' : 'text-white/90 hover:text-white'}`}
                >
                  {link.label}
                </button>
              )
            )}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:5172406865"
              className={`flex items-center gap-2 text-sm font-semibold transition-colors ${scrolled ? 'text-brand-blue hover:text-brand-blue-dark' : 'text-white hover:text-blue-200'}`}
            >
              <Phone size={16} />
              517-240-6865
            </a>
            <button
              onClick={() => handleNav('#quote')}
              className="btn-primary text-sm px-5 py-2.5"
            >
              Free Quote
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg ${scrolled ? 'text-gray-700' : 'text-white'}`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`mobile-menu lg:hidden ${mobileOpen ? 'open' : ''}`}>
          <div className="pt-4 pb-2 space-y-1 bg-white rounded-2xl mt-3 shadow-xl border border-gray-100 px-4">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="w-full text-left py-3 px-3 text-gray-700 hover:text-brand-blue hover:bg-gray-50 rounded-xl font-medium text-sm transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 pb-3 flex flex-col gap-2">
              <a
                href="tel:5172406865"
                className="btn-call text-sm justify-center"
              >
                <Phone size={16} />
                Call 517-240-6865
              </a>
              <button
                onClick={() => handleNav('#quote')}
                className="btn-primary text-sm justify-center"
              >
                Get Free Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

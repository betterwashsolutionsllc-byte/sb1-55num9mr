import { useEffect, useRef, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah M.',
    location: 'Jackson, MI',
    rating: 5,
    text: 'Better Wash Solutions completely transformed our house. The vinyl siding went from green with algae to bright white again. The crew was professional, on time, and cleaned up everything. We\'ve already booked them for next year!',
    service: 'House Washing',
  },
  {
    name: 'Tom R.',
    location: 'Lansing, MI',
    rating: 5,
    text: 'I had them clean and stain my deck that hadn\'t been touched in 6 years. The results were unbelievable — it looks brand new. Very fair pricing and they were incredibly thorough. Highly recommend!',
    service: 'Deck Restoration',
  },
  {
    name: 'Jennifer K.',
    location: 'East Lansing, MI',
    rating: 5,
    text: 'My driveway had oil stains that I thought were permanent. After one treatment they were completely gone. Worth every penny. Fast, professional, and the price was exactly what they quoted.',
    service: 'Concrete Cleaning',
  },
  {
    name: 'Mike D.',
    location: 'Okemos, MI',
    rating: 5,
    text: 'Used Better Wash for roof washing. The black streaks are all gone and our roof looks amazing. They were careful not to damage the shingles and used a safe low-pressure method. Will definitely hire again!',
    service: 'Roof Washing',
  },
  {
    name: 'Linda B.',
    location: 'Jackson, MI',
    rating: 5,
    text: 'Called on a Monday, they were out by Wednesday. Cleaned the gutters, siding, and front walkway. The whole front of our house looks decades younger. Everyone in the neighborhood has been asking who we used!',
    service: 'Full Exterior Package',
  },
  {
    name: 'Chris W.',
    location: 'Lansing, MI',
    rating: 5,
    text: 'We hired them to clean our commercial building. They scheduled around our business hours and had the whole exterior looking pristine by morning. Excellent communication throughout. Will use again quarterly.',
    service: 'Commercial Cleaning',
  },
];

export default function Reviews() {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const prev = () => setCurrent((c) => (c === 0 ? reviews.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === reviews.length - 1 ? 0 : c + 1));

  return (
    <section id="reviews" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <div className="text-brand-blue font-semibold text-sm uppercase tracking-widest mb-3">
            Customer Reviews
          </div>
          <h2 className="section-title">
            What Michigan Homeowners<br />
            <span className="text-gradient">Are Saying</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="font-bold text-xl text-brand-black">5.0</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-500">100+ Google Reviews</span>
          </div>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 mb-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className="animate-on-scroll card relative"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <Quote size={32} className="text-brand-blue/10 absolute top-4 right-4" />
              <div className="flex items-center gap-1 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">"{review.text}"</p>
              <div className="mt-auto flex items-center justify-between">
                <div>
                  <div className="font-bold text-brand-black text-sm">{review.name}</div>
                  <div className="text-gray-400 text-xs">{review.location}</div>
                </div>
                <span className="text-xs font-medium bg-blue-50 text-brand-blue px-3 py-1 rounded-full">
                  {review.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden animate-on-scroll">
          <div className="card relative">
            <Quote size={32} className="text-brand-blue/10 absolute top-4 right-4" />
            <div className="flex items-center gap-1 mb-3">
              {[...Array(reviews[current].rating)].map((_, j) => (
                <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-5">"{reviews[current].text}"</p>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-brand-black text-sm">{reviews[current].name}</div>
                <div className="text-gray-400 text-xs">{reviews[current].location}</div>
              </div>
              <span className="text-xs font-medium bg-blue-50 text-brand-blue px-3 py-1 rounded-full">
                {reviews[current].service}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-brand-blue hover:text-brand-blue transition-colors">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === current ? 'bg-brand-blue' : 'bg-gray-200'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-brand-blue hover:text-brand-blue transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Send, CheckCircle, Phone } from 'lucide-react';
import { supabase } from '../lib/supabase';

const services = [
  'House Washing',
  'Soft Washing',
  'Concrete Cleaning',
  'Deck Cleaning',
  'Deck Sanding & Staining',
  'Fence Cleaning',
  'Roof Washing',
  'Gutter Brightening',
  'Commercial Exterior Cleaning',
  'Not Sure / Multiple Services',
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  address: string;
  message: string;
}

const initial: FormState = { name: '', email: '', phone: '', service: '', address: '', message: '' };

export default function QuoteForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.service) {
      setError('Please fill in all required fields.');
      return;
    }
    setLoading(true);
    setError('');
    const { error: dbErr } = await supabase.from('quote_requests').insert([form]);
    setLoading(false);
    if (dbErr) {
      setError('Something went wrong. Please call us directly at 517-240-6865.');
    } else {
      setSubmitted(true);
      setForm(initial);
    }
  };

  return (
    <section id="quote" className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left panel */}
          <div>
            <div className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">
              Free Estimate
            </div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-white leading-tight mb-6">
              Get Your Free<br />
              <span className="text-blue-300">No-Obligation Quote</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-8">
              Fill out the form and we'll get back to you within a few hours with a custom quote for your property.
              No pressure, no hassle — just honest pricing.
            </p>

            <div className="space-y-5">
              {[
                { icon: '✓', text: 'Response within a few hours' },
                { icon: '✓', text: 'Free on-site assessment available' },
                { icon: '✓', text: 'Transparent, itemized pricing' },
                { icon: '✓', text: 'No hidden fees or surprises' },
                { icon: '✓', text: 'Schedule at your convenience' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-brand-blue rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-white/80 text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-white/5 border border-white/10 rounded-2xl">
              <p className="text-white/60 text-sm mb-3">Prefer to call? We're ready to help.</p>
              <a href="tel:5172406865" className="btn-call text-base inline-flex">
                <Phone size={18} />
                517-240-6865
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h3 className="font-display font-bold text-2xl text-brand-black mb-2">
                  Quote Request Sent!
                </h3>
                <p className="text-gray-500 mb-6">
                  Thanks! We'll reach out within a few hours with your custom estimate.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-primary"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display font-bold text-xl text-brand-black mb-2">
                  Request a Free Quote
                </h3>
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                    {error}
                  </div>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      placeholder="John Smith"
                      value={form.name}
                      onChange={set('name')}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Phone *</label>
                    <input
                      type="tel"
                      placeholder="(517) 555-1234"
                      value={form.phone}
                      onChange={set('phone')}
                      className="input-field"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={set('email')}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Service Needed *</label>
                  <select value={form.service} onChange={set('service')} className="input-field" required>
                    <option value="">Select a service...</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Property Address</label>
                  <input
                    type="text"
                    placeholder="123 Main St, Jackson, MI 49201"
                    value={form.address}
                    onChange={set('address')}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Additional Notes</label>
                  <textarea
                    placeholder="Tell us more about your project, any specific concerns, preferred timing..."
                    value={form.message}
                    onChange={set('message')}
                    rows={4}
                    className="input-field resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <>
                      <Send size={18} />
                      Send My Quote Request
                    </>
                  )}
                </button>
                <p className="text-gray-400 text-xs text-center">
                  We respect your privacy. Your info is never shared or sold.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Phone, Mail, MessageSquare, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    platform: '',
    investment: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold via-royal-blue to-gold"></div>
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-royal-blue/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-playfair text-5xl lg:text-6xl font-bold text-charcoal mb-4">
            Join The Bull Run Today
          </h2>
          <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
            Experience growth through strategy, not luck. Let your capital work smarter.
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-gold to-royal-blue mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8 animate-fade-in-left">
            <div className="bg-gradient-to-br from-cream to-white rounded-2xl p-8 shadow-xl border border-gold/20">
              <h3 className="font-playfair text-3xl font-bold text-charcoal mb-6">Get Started Today</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300 outline-none"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300 outline-none"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Trading Platform</label>
                  <select
                    name="platform"
                    value={formData.platform}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300 outline-none"
                    required
                  >
                    <option value="">Select Platform</option>
                    <option value="exness">Exness</option>
                    <option value="binance">Binance</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Investment Range</label>
                  <select
                    name="investment"
                    value={formData.investment}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300 outline-none"
                    required
                  >
                    <option value="">Select Range</option>
                    <option value="1k-5k">$1,000 - $5,000</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k+">$25,000+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300 outline-none resize-none"
                    placeholder="Tell us about your trading goals..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-gold to-royal-blue text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:shadow-gold/30 hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Submit Application
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-8 animate-fade-in-right">
            <div className="bg-gradient-to-br from-cream to-white rounded-2xl p-8 shadow-xl border border-gold/20">
              <h3 className="font-playfair text-3xl font-bold text-charcoal mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                    <Phone className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal mb-1">Phone</h4>
                    <a href="tel:+919876543210" className="text-gray-600 hover:text-gold transition-colors duration-300">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-royal-blue/10 flex items-center justify-center group-hover:bg-royal-blue/20 transition-colors duration-300">
                    <Mail className="w-6 h-6 text-royal-blue" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal mb-1">Email</h4>
                    <a href="mailto:contact@theangrybull.com" className="text-gray-600 hover:text-royal-blue transition-colors duration-300">
                      contact@theangrybull.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-300">
                    <MessageSquare className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal mb-1">WhatsApp</h4>
                    <a href="https://wa.me/919876543210" className="text-gray-600 hover:text-green-600 transition-colors duration-300">
                      Chat with us
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gold/10 to-royal-blue/10 rounded-2xl p-8 border border-gold/20">
              <h4 className="font-playfair text-2xl font-bold text-charcoal mb-4">Why Choose The Angry Bull?</h4>
              <ul className="space-y-3">
                {[
                  'Professional risk management',
                  'Transparent performance tracking',
                  'Dedicated support team',
                  'No hidden fees or charges',
                  'Secure API-only connections'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

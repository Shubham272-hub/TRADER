import { Instagram, Send, Mail, TrendingUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cream border-t border-gold/20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-royal-blue rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 py-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-royal-blue flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <span className="font-playfair text-2xl font-bold text-charcoal">The Angry Bull</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Empowering traders worldwide with professional copy trading services in Ethereum and Gold markets.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-charcoal mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['About Us', 'Services', 'Performance', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-600 hover:text-gold transition-colors duration-300 text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-charcoal mb-4">Legal</h3>
            <ul className="space-y-2">
              {['Terms of Service', 'Privacy Policy', 'Risk Disclosure', 'Cookie Policy'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-600 hover:text-gold transition-colors duration-300 text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-charcoal mb-4">Connect With Us</h3>
            <div className="flex gap-3 mb-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/20 to-royal-blue/20 hover:from-gold hover:to-royal-blue flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-charcoal hover:text-white transition-colors" />
              </a>

              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/20 to-royal-blue/20 hover:from-gold hover:to-royal-blue flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Telegram"
              >
                <Send className="w-5 h-5 text-charcoal hover:text-white transition-colors" />
              </a>

              <a
                href="mailto:contact@theangrybull.com"
                className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/20 to-royal-blue/20 hover:from-gold hover:to-royal-blue flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-charcoal hover:text-white transition-colors" />
              </a>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed">
              Get daily market insights and updates on our social channels
            </p>
          </div>
        </div>

        <div className="border-t border-gold/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600">
              © {currentYear} The Angry Bull – Social Trading Community
            </p>

            <p className="text-xs text-gray-500 text-center md:text-right max-w-md">
              Trading involves substantial risk. Past performance is not indicative of future results.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

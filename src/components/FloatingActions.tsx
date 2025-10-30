import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 animate-pulse-gentle"
        aria-label="Contact via WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />

        <span className="absolute right-full mr-3 bg-charcoal text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chat on WhatsApp
        </span>

        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping-slow opacity-75"></span>
      </a>

      <a
        href="tel:+919876543210"
        className="group relative w-14 h-14 bg-gradient-to-br from-gold to-royal-blue hover:from-royal-blue hover:to-gold rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 animate-pulse-gentle"
        aria-label="Call us"
        style={{ animationDelay: '1s' }}
      >
        <Phone className="w-7 h-7 text-white" />

        <span className="absolute right-full mr-3 bg-charcoal text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Call Now
        </span>

        <span className="absolute inset-0 rounded-full bg-gold animate-ping-slow opacity-75"></span>
      </a>
    </div>
  );
}

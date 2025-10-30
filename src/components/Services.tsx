import { Link, Copy, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: Link,
    title: 'Connect Your Account',
    description: 'Link your Exness or Binance trading account securely with just a few clicks.',
    step: '01'
  },
  {
    icon: Copy,
    title: 'Auto Copy Trades',
    description: 'Every trade executed by The Angry Bull is mirrored automatically to your account.',
    step: '02'
  },
  {
    icon: TrendingUp,
    title: 'Earn & Grow',
    description: 'Watch your profits compound while you stay in complete control of your capital.',
    step: '03'
  }
];

export default function Services() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="candlestick" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <line x1="20" y1="10" x2="20" y2="90" stroke="#C8A951" strokeWidth="1" />
              <rect x="15" y="30" width="10" height="30" fill="#C8A951" opacity="0.5" />
              <line x1="50" y1="20" x2="50" y2="80" stroke="#C8A951" strokeWidth="1" />
              <rect x="45" y="40" width="10" height="20" fill="#C8A951" opacity="0.5" />
              <line x1="80" y1="15" x2="80" y2="85" stroke="#C8A951" strokeWidth="1" />
              <rect x="75" y="35" width="10" height="25" fill="#C8A951" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#candlestick)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-playfair text-5xl lg:text-6xl font-bold text-charcoal mb-4">
            Trade Smarter. <span className="text-gold">Copy with Confidence.</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-gold to-royal-blue mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 animate-fade-in-up border-2 border-transparent hover:border-gold"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="absolute top-0 right-0 font-playfair text-8xl font-bold text-gold/5 -mt-4 -mr-4 group-hover:text-gold/10 transition-colors duration-500">
                {service.step}
              </div>

              <div className="relative z-10 space-y-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-gold/20 to-royal-blue/20 group-hover:from-gold/30 group-hover:to-royal-blue/30 transition-all duration-500 group-hover:scale-110">
                  <service.icon className="w-10 h-10 text-gold group-hover:text-royal-blue transition-colors duration-500" />
                </div>

                <h3 className="font-playfair text-2xl font-bold text-charcoal group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                <div className="pt-4">
                  <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-gold to-royal-blue rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: '450ms' }}>
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg border border-gold/20">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700">Secure connections via API keys only - No password sharing required</span>
          </div>
        </div>
      </div>
    </section>
  );
}

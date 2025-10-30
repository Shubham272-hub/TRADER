import { ArrowDown, TrendingUp, BarChart3 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream">
      <div className="absolute inset-0 bg-gradient-radial from-gold/10 via-transparent to-transparent"></div>

      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-royal-blue rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-block">
              <span className="text-gold font-orbitron text-sm tracking-wider uppercase border border-gold/30 px-4 py-2 rounded-full">
                Premium Social Trading
              </span>
            </div>

            <h1 className="font-playfair text-6xl lg:text-7xl font-bold text-charcoal leading-tight">
              Empowering Traders.<br />
              <span className="text-gold">Multiplying Wealth.</span>
            </h1>

            <p className="text-xl text-gray-700 leading-relaxed max-w-xl">
              Copy the precision of professional trading in Ethereum & Gold with The Angry Bull community.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="group bg-gradient-to-r from-gold to-royal-blue text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:shadow-gold/30 hover:scale-105 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Join Copy Trading
              </button>

              <button className="group bg-transparent border-2 border-gold text-charcoal px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-gold hover:text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                View Live Performance
              </button>
            </div>
          </div>

          <div className="relative animate-fade-in-up delay-200">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-royal-blue/20 rounded-full blur-2xl animate-pulse-slow"></div>

              <div className="relative z-10 flex items-center justify-center h-full animate-float">
                <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
                  <defs>
                    <linearGradient id="bullGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#C8A951" />
                      <stop offset="100%" stopColor="#1A73E8" />
                    </linearGradient>
                  </defs>

                  <circle cx="100" cy="100" r="80" fill="none" stroke="url(#bullGradient)" strokeWidth="3" opacity="0.3" />
                  <circle cx="100" cy="100" r="70" fill="none" stroke="url(#bullGradient)" strokeWidth="2" opacity="0.5" />

                  <path d="M70 120 L80 100 L90 120 L100 80 L110 120 L120 100 L130 120"
                        fill="none"
                        stroke="url(#bullGradient)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-draw-line" />

                  <text x="100" y="150" textAnchor="middle" className="font-playfair font-bold text-3xl" fill="#C8A951">
                    BULL
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2 text-gold">
          <span className="text-sm font-medium">Scroll to Learn More</span>
          <ArrowDown className="w-5 h-5" />
        </div>
      </div>
    </section>
  );
}

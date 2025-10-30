import { TrendingUp, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, #C8A951 0px, transparent 1px, transparent 40px),
                           repeating-linear-gradient(90deg, #C8A951 0px, transparent 1px, transparent 40px)`
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-playfair text-5xl lg:text-6xl font-bold text-charcoal mb-4">
            Meet The Vision Behind The Bull.
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-gold to-royal-blue mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <div className="space-y-6 animate-fade-in-left">
            <p className="text-xl text-gray-700 leading-relaxed">
              Founded by <span className="font-semibold text-gold">Suyog Phutane</span>, The Angry Bull represents precision, discipline, and long-term profitability.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              With years of experience in <span className="font-semibold">Ethereum and XAU/USD trading</span>, Suyog leads a community built on trust and consistent performance.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 text-gold mb-2">
                  <TrendingUp className="w-8 h-8" />
                </div>
                <div className="font-orbitron text-2xl font-bold text-charcoal">5+</div>
                <div className="text-sm text-gray-600">Years Trading</div>
              </div>

              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-royal-blue/10 text-royal-blue mb-2">
                  <Award className="w-8 h-8" />
                </div>
                <div className="font-orbitron text-2xl font-bold text-charcoal">94%</div>
                <div className="text-sm text-gray-600">Win Rate</div>
              </div>

              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 text-gold mb-2">
                  <Users className="w-8 h-8" />
                </div>
                <div className="font-orbitron text-2xl font-bold text-charcoal">250+</div>
                <div className="text-sm text-gray-600">Active Traders</div>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in-right">
            <div className="relative bg-gradient-to-br from-cream to-white p-8 rounded-2xl shadow-2xl border border-gold/20">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold to-royal-blue rounded-t-2xl"></div>

              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4 animate-pulse-slow" style={{ animationDelay: `${i * 200}ms` }}>
                    <div className="w-2 h-2 rounded-full bg-gold"></div>
                    <div className="flex-1 h-8 bg-gradient-to-r from-gold/20 to-transparent rounded-lg relative overflow-hidden">
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-gold/40 to-royal-blue/40 animate-slide-right"
                        style={{
                          width: `${Math.random() * 40 + 60}%`,
                          animationDelay: `${i * 300}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gold/20 text-center">
                <p className="text-sm text-gray-600 italic">"Strategy over speculation, always."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

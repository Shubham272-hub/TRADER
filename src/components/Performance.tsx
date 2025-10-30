import { useEffect, useState } from 'react';
import { TrendingUp, Target, Users, Award } from 'lucide-react';

const stats = [
  { icon: TrendingUp, label: 'ROI', value: 182.5, suffix: '%', color: 'text-gold' },
  { icon: Target, label: 'Win Rate', value: 94, suffix: '%', color: 'text-royal-blue' },
  { icon: Users, label: 'Clients Served', value: 250, suffix: '+', color: 'text-gold' },
  { icon: Award, label: 'Active Positions', value: 12, suffix: '', color: 'text-royal-blue' }
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="font-orbitron text-5xl font-bold">
      {count.toFixed(value % 1 !== 0 ? 1 : 0)}{suffix}
    </span>
  );
}

export default function Performance() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-royal-blue/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-playfair text-5xl lg:text-6xl font-bold text-charcoal mb-4">
            Consistent Results. <span className="text-gold">Transparent Performance.</span>
          </h2>
          <p className="text-xl text-gray-600 mt-4">
            Track live results in Ethereum (ETH/USD) and Gold (XAU/USD)
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-gold to-royal-blue mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 max-w-7xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-cream to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gold/10 hover:border-gold/30 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-gold/20 to-royal-blue/20 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>

                <div className={stat.color}>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>

                <div className="text-sm font-medium text-gray-600 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-cream to-white rounded-2xl p-6 shadow-xl border border-gold/20 animate-fade-in-left">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-playfair text-2xl font-bold text-charcoal">Ethereum (ETH/USD)</h3>
              <span className="px-3 py-1 bg-green-500/10 text-green-600 rounded-full text-sm font-semibold">LIVE</span>
            </div>

            <div className="aspect-video bg-white rounded-xl overflow-hidden border border-gray-200">
              <iframe
                src="https://www.tradingview.com/widgetembed/?frameElementId=tradingview_chart&symbol=BINANCE%3AETHUSDT&interval=D&hidesidetoolbar=0&symboledit=1&saveimage=0&toolbarbg=f1f3f6&studies=%5B%5D&theme=light&style=1&timezone=Etc%2FUTC&withdateranges=1&studies_overrides=%7B%7D&overrides=%7B%7D&enabled_features=%5B%5D&disabled_features=%5B%5D&locale=en&utm_source=&utm_medium=widget_new&utm_campaign=chart&utm_term=BINANCE%3AETHUSDT"
                className="w-full h-full"
                frameBorder="0"
                allowTransparency={true}
                scrolling="no"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cream to-white rounded-2xl p-6 shadow-xl border border-gold/20 animate-fade-in-right">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-playfair text-2xl font-bold text-charcoal">Gold (XAU/USD)</h3>
              <span className="px-3 py-1 bg-green-500/10 text-green-600 rounded-full text-sm font-semibold">LIVE</span>
            </div>

            <div className="aspect-video bg-white rounded-xl overflow-hidden border border-gray-200">
              <iframe
                src="https://www.tradingview.com/widgetembed/?frameElementId=tradingview_chart_gold&symbol=OANDA%3AXAUUSD&interval=D&hidesidetoolbar=0&symboledit=1&saveimage=0&toolbarbg=f1f3f6&studies=%5B%5D&theme=light&style=1&timezone=Etc%2FUTC&withdateranges=1&studies_overrides=%7B%7D&overrides=%7B%7D&enabled_features=%5B%5D&disabled_features=%5B%5D&locale=en&utm_source=&utm_medium=widget_new&utm_campaign=chart&utm_term=OANDA%3AXAUUSD"
                className="w-full h-full"
                frameBorder="0"
                allowTransparency={true}
                scrolling="no"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>

        <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <p className="text-sm text-gray-500 italic">
            Performance data is updated in real-time. Past performance does not guarantee future results.
          </p>
        </div>
      </div>
    </section>
  );
}

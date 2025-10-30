import { Star, TrendingUp } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh K.',
    role: 'Software Engineer',
    roi: '+156%',
    review: 'Stable, consistent performance every month. The Angry Bull strategy has completely changed my trading approach.',
    rating: 5,
    months: 8
  },
  {
    name: 'Priya M.',
    role: 'Business Owner',
    roi: '+203%',
    review: 'Finally found a copy trading service I can trust. Transparent, professional, and most importantly - profitable.',
    rating: 5,
    months: 12
  },
  {
    name: 'Amit S.',
    role: 'Financial Analyst',
    roi: '+178%',
    review: 'The risk management is exceptional. I sleep well knowing my capital is being traded by professionals.',
    rating: 5,
    months: 10
  },
  {
    name: 'Sneha P.',
    role: 'Entrepreneur',
    roi: '+145%',
    review: 'Started small to test the waters. Now it\'s my primary passive income source. Highly recommended!',
    rating: 5,
    months: 6
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-gold via-transparent to-royal-blue"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-playfair text-5xl lg:text-6xl font-bold text-charcoal mb-4">
            Trusted by a <span className="text-gold">Growing Community.</span>
          </h2>
          <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
            Join hundreds of traders who have transformed their financial future with The Angry Bull
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-gold to-royal-blue mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-full bg-white/40 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-gold/50">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold to-royal-blue rounded-t-2xl transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>

                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-lg text-charcoal">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>

                    <div className="flex items-center gap-1 bg-gold/10 px-2 py-1 rounded-full">
                      <TrendingUp className="w-4 h-4 text-gold" />
                      <span className="text-sm font-bold text-gold">{testimonial.roi}</span>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>

                  <p className="text-gray-700 text-sm leading-relaxed italic">
                    "{testimonial.review}"
                  </p>

                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-500">
                      Trading for {testimonial.months} months
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          <div className="inline-flex items-center gap-8 bg-white/60 backdrop-blur-lg px-8 py-4 rounded-full shadow-lg border border-gold/20">
            <div className="text-center">
              <div className="font-orbitron text-3xl font-bold text-gold">4.9/5</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>

            <div className="w-px h-12 bg-gray-300"></div>

            <div className="text-center">
              <div className="font-orbitron text-3xl font-bold text-royal-blue">250+</div>
              <div className="text-sm text-gray-600">Happy Clients</div>
            </div>

            <div className="w-px h-12 bg-gray-300"></div>

            <div className="text-center">
              <div className="font-orbitron text-3xl font-bold text-gold">98%</div>
              <div className="text-sm text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

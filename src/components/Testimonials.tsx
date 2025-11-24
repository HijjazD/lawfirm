import { Star, Quote } from 'lucide-react';

function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'CEO, TechStart Inc.',
      image: 'https://images.pexels.com/photos/3748221/pexels-photo-3748221.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'Sterling & Associates provided exceptional guidance during our company merger. Their expertise in corporate law and attention to detail made a complex process seamless. Highly recommend!'
    },
    {
      name: 'James Patterson',
      role: 'Small Business Owner',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'When I needed help with a commercial dispute, their litigation team fought tirelessly for my interests. Professional, responsive, and incredibly knowledgeable. Worth every penny.'
    },
    {
      name: 'Emily Chen',
      role: 'Working Parent',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'During a difficult custody case, the family law team showed compassion while fighting for my rights. They explained everything clearly and kept me informed throughout the process.'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Entrepreneur',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'Their IP team helped protect my startup\'s innovations with trademark and patent filings. They made the complex legal process understandable and delivered results quickly.'
    },
    {
      name: 'Lisa Thompson',
      role: 'Real Estate Investor',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'I\'ve worked with Sterling & Associates on multiple property transactions. Their property law expertise has been invaluable, saving me from potential pitfalls and ensuring smooth closings.'
    },
    {
      name: 'David Martinez',
      role: 'HR Director',
      image: 'https://images.pexels.com/photos/3760809/pexels-photo-3760809.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      text: 'As an HR professional, I rely on their employment law guidance regularly. They help us navigate complex workplace issues with confidence and keep our company compliant.'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-slate-800 p-8 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-slate-700 hover:border-amber-500"
            >
              <Quote className="h-10 w-10 text-amber-500/30 mb-4" />

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-500 text-amber-500" />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-600">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-amber-500"
                />
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-300 mb-4">Join hundreds of satisfied clients who trust us with their legal needs</p>
          <div className="flex justify-center items-center gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-amber-500">500+</div>
              <div className="text-gray-400">Happy Clients</div>
            </div>
            <div className="w-px h-12 bg-gray-600"></div>
            <div>
              <div className="text-4xl font-bold text-amber-500">4.9/5</div>
              <div className="text-gray-400">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-gray-600"></div>
            <div>
              <div className="text-4xl font-bold text-amber-500">98%</div>
              <div className="text-gray-400">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

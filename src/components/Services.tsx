import { Building2, Gavel, Heart, Lightbulb, Home, Briefcase } from 'lucide-react';

function Services() {
  const services = [
    {
      icon: Building2,
      title: 'Corporate Law',
      description: 'Comprehensive legal support for businesses, including contracts, compliance, mergers, and acquisitions.',
      features: ['Business Formation', 'Contract Negotiation', 'M&A Advisory']
    },
    {
      icon: Gavel,
      title: 'Litigation',
      description: 'Aggressive representation in civil and commercial disputes with a track record of successful outcomes.',
      features: ['Civil Litigation', 'Commercial Disputes', 'Trial Representation']
    },
    {
      icon: Heart,
      title: 'Family Law',
      description: 'Compassionate guidance through divorce, custody, adoption, and other family legal matters.',
      features: ['Divorce & Separation', 'Child Custody', 'Adoption Services']
    },
    {
      icon: Lightbulb,
      title: 'Intellectual Property',
      description: 'Protect your innovations, trademarks, and creative works with expert IP legal services.',
      features: ['Patent Applications', 'Trademark Protection', 'Copyright Law']
    },
    {
      icon: Home,
      title: 'Property Law',
      description: 'Expert assistance with real estate transactions, property disputes, and land development.',
      features: ['Real Estate Transactions', 'Property Disputes', 'Land Development']
    },
    {
      icon: Briefcase,
      title: 'Employment Law',
      description: 'Protecting employee rights and advising employers on workplace legal compliance.',
      features: ['Employment Contracts', 'Workplace Disputes', 'Discrimination Cases']
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Our Practice Areas</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive legal services tailored to meet your unique needs across multiple practice areas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white p-8 rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 hover:border-amber-500"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-amber-500/10 rounded-lg mb-6 group-hover:bg-amber-500 transition-colors">
                  <Icon className="h-8 w-8 text-amber-500 group-hover:text-white transition-colors" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-amber-500 transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="mt-6 text-amber-500 font-semibold hover:text-amber-600 transition-colors flex items-center group-hover:translate-x-2 duration-300">
                  Learn More
                  <span className="ml-2">→</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;

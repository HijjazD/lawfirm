import { Award, Users, Target, Shield, Scale } from 'lucide-react';

function About() {
  const values = [
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We uphold the highest ethical standards in every case we handle.'
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'Committed to delivering outstanding results through meticulous preparation.'
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Your goals and concerns are at the heart of everything we do.'
    },
    {
      icon: Award,
      title: 'Proven Success',
      description: 'Decades of successful outcomes and satisfied clients speak for themselves.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">About Our Firm</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-slate-900">Over 35 Years of Legal Excellence</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Founded in 1985, Sterling & Associates has grown to become one of the most respected law firms in the region. Our team of experienced attorneys is dedicated to protecting your rights and achieving the best possible outcomes for our clients.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We combine deep legal knowledge with a practical understanding of our clients' needs, whether you're an individual, family, or business seeking expert legal counsel.
            </p>
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-4xl font-bold text-amber-500">500+</div>
                <div className="text-gray-600 font-medium">Cases Won</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-amber-500">35+</div>
                <div className="text-gray-600 font-medium">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-amber-500">98%</div>
                <div className="text-gray-600 font-medium">Success Rate</div>
              </div>
            </div>
          </div>

          <div className="relative h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg shadow-2xl overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <Scale className="h-32 w-32 text-amber-500/20" />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-slate-50 hover:bg-slate-900 rounded-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <Icon className="h-12 w-12 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-bold text-slate-900 group-hover:text-white mb-3 transition-colors">
                  {value.title}
                </h4>
                <p className="text-gray-600 group-hover:text-gray-300 transition-colors leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;

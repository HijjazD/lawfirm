import { Calendar, Clock, ArrowRight } from 'lucide-react';

function Blog() {
  const posts = [
    {
      image: 'https://images.pexels.com/photos/5668838/pexels-photo-5668838.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Understanding Corporate Compliance in 2024',
      excerpt: 'Stay ahead of regulatory changes with our comprehensive guide to corporate compliance requirements for the new year.',
      date: 'March 15, 2024',
      readTime: '5 min read',
      category: 'Corporate Law'
    },
    {
      image: 'https://images.pexels.com/photos/8730859/pexels-photo-8730859.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Navigating Family Law: A Guide for Parents',
      excerpt: 'Essential information for parents going through custody arrangements and understanding their rights and responsibilities.',
      date: 'March 10, 2024',
      readTime: '7 min read',
      category: 'Family Law'
    },
    {
      image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Protecting Your Intellectual Property',
      excerpt: 'Learn the essential steps to safeguard your innovations, trademarks, and creative works in an increasingly digital world.',
      date: 'March 5, 2024',
      readTime: '6 min read',
      category: 'IP Law'
    },
    {
      image: 'https://images.pexels.com/photos/6077447/pexels-photo-6077447.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Real Estate Transaction Best Practices',
      excerpt: 'Key considerations and legal requirements when buying or selling property to ensure a smooth transaction.',
      date: 'February 28, 2024',
      readTime: '8 min read',
      category: 'Property Law'
    },
    {
      image: 'https://images.pexels.com/photos/8112198/pexels-photo-8112198.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Employment Rights in the Modern Workplace',
      excerpt: 'Understanding your rights as an employee and what protections are available under current employment law.',
      date: 'February 22, 2024',
      readTime: '5 min read',
      category: 'Employment Law'
    },
    {
      image: 'https://images.pexels.com/photos/5668882/pexels-photo-5668882.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Litigation Strategy: When to Settle vs. Trial',
      excerpt: 'Expert insights on making the strategic decision between settlement negotiations and going to trial.',
      date: 'February 15, 2024',
      readTime: '6 min read',
      category: 'Litigation'
    }
  ];

  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Legal Insights & News</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with the latest legal developments, expert analysis, and practical advice from our team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article
              key={index}
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-500 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <button className="flex items-center gap-2 text-amber-500 font-semibold hover:text-amber-600 transition-colors group-hover:gap-3 duration-300">
                  Read Article
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 border-2 border-slate-900 text-slate-900 font-semibold rounded-lg hover:bg-slate-900 hover:text-white transition-all duration-300">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
}

export default Blog;

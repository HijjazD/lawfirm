import { useState } from 'react';
import { Menu, X, Scale } from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed w-full bg-slate-900 text-white z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <Scale className="h-8 w-8 text-amber-500" />
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Sterling & Associates</h1>
              <p className="text-xs text-gray-300">Legal Excellence Since 1985</p>
            </div>
          </div>

          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="hover:text-amber-500 transition-colors font-medium">Home</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-amber-500 transition-colors font-medium">About</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-amber-500 transition-colors font-medium">Services</button>
            <button onClick={() => scrollToSection('blog')} className="hover:text-amber-500 transition-colors font-medium">Blog</button>
            <button onClick={() => scrollToSection('testimonials')} className="hover:text-amber-500 transition-colors font-medium">Testimonials</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-amber-500 transition-colors font-medium">Contact</button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700">
          <div className="px-4 py-4 space-y-3">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 hover:text-amber-500 transition-colors font-medium">Home</button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 hover:text-amber-500 transition-colors font-medium">About</button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left py-2 hover:text-amber-500 transition-colors font-medium">Services</button>
            <button onClick={() => scrollToSection('blog')} className="block w-full text-left py-2 hover:text-amber-500 transition-colors font-medium">Blog</button>
            <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left py-2 hover:text-amber-500 transition-colors font-medium">Testimonials</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 hover:text-amber-500 transition-colors font-medium">Contact</button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

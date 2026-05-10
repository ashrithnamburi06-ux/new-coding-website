import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-dark py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
              <BookOpen size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight">EduNext</span>
          </Link>
          
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-textSub hover:text-primary transition-colors font-medium">Home</Link>
            <Link to="/#courses" className="text-textSub hover:text-primary transition-colors font-medium">Courses</Link>
            <Link to="/#about" className="text-textSub hover:text-primary transition-colors font-medium">About</Link>
            <Link to="/portal" className="text-textSub hover:text-primary transition-colors font-medium">Student Portal</Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/portal" className="font-medium text-textMain hover:text-primary transition-colors">Log in</Link>
            <Link to="/portal" className="bg-primary text-white px-6 py-2.5 rounded-full font-medium hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              Book Free Demo
            </Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-textMain p-2">
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 w-full border-t border-gray-100 py-4 px-4 flex flex-col gap-4">
          <Link to="/" className="text-textMain font-medium p-2">Home</Link>
          <Link to="/#courses" className="text-textMain font-medium p-2">Courses</Link>
          <Link to="/portal" className="text-textMain font-medium p-2">Student Portal</Link>
          <Link to="/portal" className="bg-primary text-white text-center px-6 py-3 rounded-xl font-medium mt-2">
            Book Free Demo
          </Link>
        </div>
      )}
    </nav>
  );
}

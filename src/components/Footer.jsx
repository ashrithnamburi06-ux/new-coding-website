import { Link } from 'react-router-dom';
import { BookOpen, MessageCircle, Mail, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <BookOpen size={20} />
              </div>
              <span className="font-bold text-lg tracking-tight">EduNext</span>
            </Link>
            <p className="text-textSub text-sm mb-6">
              Interactive live learning platform designed for modern students. Learn smarter, build your future.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><MessageCircle size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Mail size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Globe size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-textMain mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><Link to="/#courses" className="text-textSub hover:text-primary text-sm transition-colors">Courses</Link></li>
              <li><Link to="/#mentors" className="text-textSub hover:text-primary text-sm transition-colors">Mentors</Link></li>
              <li><Link to="/portal" className="text-textSub hover:text-primary text-sm transition-colors">Student Portal</Link></li>
              <li><Link to="/#pricing" className="text-textSub hover:text-primary text-sm transition-colors">Pricing</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-textMain mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/#about" className="text-textSub hover:text-primary text-sm transition-colors">About Us</Link></li>
              <li><Link to="/#careers" className="text-textSub hover:text-primary text-sm transition-colors">Careers</Link></li>
              <li><Link to="/#contact" className="text-textSub hover:text-primary text-sm transition-colors">Contact</Link></li>
              <li><Link to="/#blog" className="text-textSub hover:text-primary text-sm transition-colors">Blog</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-textMain mb-4">Stay Updated</h4>
            <p className="text-textSub text-sm mb-4">Subscribe to our newsletter for the latest updates.</p>
            <div className="flex">
              <input type="email" placeholder="Email address" className="bg-gray-50 border border-gray-200 text-sm rounded-l-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary/20" />
              <button className="bg-primary text-white px-4 py-2 rounded-r-xl text-sm font-medium hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-textSub text-sm">© 2026 EduNext Platform. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="text-textSub hover:text-primary text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-textSub hover:text-primary text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

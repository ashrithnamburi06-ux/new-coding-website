import { motion } from 'framer-motion';
import { Calendar, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardPreview() {
  return (
    <section className="py-24 bg-textMain relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              A Learning Portal You'll Actually Love
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-lg">
              We've designed our student dashboard to be distraction-free, intuitive, and motivating. Track progress, join classes, and submit assignments effortlessly.
            </p>
            <Link to="/portal" className="inline-flex bg-white text-textMain px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors">
              Explore Portal
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Mockup Board */}
            <div className="bg-white rounded-2xl p-6 shadow-2xl relative z-10 border border-gray-100 overflow-hidden">
              <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex justify-center items-center font-bold text-primary">JD</div>
                  <div>
                    <div className="font-bold text-textMain">Welcome back, John!</div>
                    <div className="text-sm text-textSub">You have 2 classes today.</div>
                  </div>
                </div>
                <div className="bg-success/10 text-success px-3 py-1 rounded-full text-sm font-semibold">
                  68% Complete
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-secondary/50 p-4 rounded-xl flex items-center justify-between border border-primary/10">
                  <div className="flex gap-4 items-center">
                    <div className="bg-white p-3 rounded-xl shadow-sm"><Calendar size={20} className="text-primary"/></div>
                    <div>
                      <div className="font-semibold text-textMain">Advanced Calculus Live</div>
                      <div className="text-sm text-textSub flex items-center gap-1"><Clock size={14}/> Starts in 15 mins</div>
                    </div>
                  </div>
                  <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium">Join Now</button>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-xl flex items-center justify-between border border-gray-100">
                  <div className="flex gap-4 items-center">
                    <div className="bg-white p-3 rounded-xl shadow-sm"><CheckCircle size={20} className="text-success"/></div>
                    <div>
                      <div className="font-semibold text-textMain">Physics Assignment</div>
                      <div className="text-sm text-textSub">Submitted yesterday</div>
                    </div>
                  </div>
                  <div className="text-success font-semibold text-sm">Graded: A</div>
                </div>
              </div>
            </div>

            {/* Decorative elements behind */}
            <div className="absolute -top-10 -right-10 w-full h-full bg-primary/20 rounded-3xl -z-10 blur-xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

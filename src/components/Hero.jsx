import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary"></span>
              New Interactive Courses Available
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-textMain mb-6 leading-tight">
              Learn Smarter. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Build Your Future.
              </span>
            </h1>
            <p className="text-lg text-textSub mb-8 leading-relaxed max-w-xl">
              An interactive live learning platform designed for modern students. Experience premium education with top mentors and dynamic resources.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/portal" className="inline-flex justify-center items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300">
                Book Free Demo <ArrowRight size={20} />
              </Link>
              <a href="#courses" className="inline-flex justify-center items-center gap-2 bg-white text-textMain border border-gray-200 px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-50 hover:shadow-md transition-all duration-300">
                <PlayCircle size={20} className="text-primary" /> Explore Courses
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
             {/* Abstract 3D/Illustration placeholder */}
             <div className="relative w-full max-w-md aspect-square bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl rounded-full border border-white/50"></div>
                
                {/* Floating Cards */}
                <motion.div 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -left-8 top-1/4 glass-dark p-4 rounded-2xl flex items-center gap-4 shadow-xl"
                >
                  <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center text-success font-bold text-xl">A+</div>
                  <div>
                    <p className="text-sm font-bold text-textMain">Top Score</p>
                    <p className="text-xs text-textSub">Mathematics</p>
                  </div>
                </motion.div>

                <motion.div 
                  animate={{ y: [10, -10, 10] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  className="absolute -right-4 bottom-1/3 glass-dark p-4 rounded-2xl flex items-center gap-4 shadow-xl"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <PlayCircle size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-textMain">Live Class</p>
                    <p className="text-xs text-textSub">Starting in 5m</p>
                  </div>
                </motion.div>
                
                {/* Center Image/Illustration */}
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students learning" className="w-64 h-64 object-cover rounded-3xl shadow-2xl z-10" />
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Clock, Users, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const courses = [
  {
    id: 1,
    title: 'Advanced Web Development',
    category: 'Technology',
    level: 'Intermediate',
    duration: '12 Weeks',
    students: 1240,
    rating: 4.8,
    isLive: true,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    instructor: { name: 'Sarah Drasner', avatar: 'https://i.pravatar.cc/150?u=sarah' }
  },
  {
    id: 2,
    title: 'Data Science Fundamentals',
    category: 'Data',
    level: 'Beginner',
    duration: '8 Weeks',
    students: 850,
    rating: 4.9,
    isLive: false,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    instructor: { name: 'Andrew Ng', avatar: 'https://i.pravatar.cc/150?u=andrew' }
  },
  {
    id: 3,
    title: 'UI/UX Design Masterclass',
    category: 'Design',
    level: 'All Levels',
    duration: '10 Weeks',
    students: 2100,
    rating: 4.7,
    isLive: true,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    instructor: { name: 'Gary Hustwit', avatar: 'https://i.pravatar.cc/150?u=gary' }
  }
];

export default function Courses() {
  return (
    <section id="courses" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-textMain mb-4">Explore Our Top Courses</h2>
          <p className="text-textSub text-lg">Discover premium educational content designed to help you master new skills and advance your career.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-textMain">
                    {course.category}
                  </span>
                  {course.isLive && (
                    <span className="px-3 py-1 bg-red-500/90 backdrop-blur-sm text-xs font-semibold rounded-full text-white flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> Live
                    </span>
                  )}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center text-sm text-textSub mb-3">
                  <span className="flex items-center gap-1"><Clock size={16} /> {course.duration}</span>
                  <span className="flex items-center gap-1"><Users size={16} /> {course.students}</span>
                  <span className="flex items-center gap-1 text-yellow-500"><Star size={16} fill="currentColor" /> {course.rating}</span>
                </div>
                <h3 className="text-xl font-bold text-textMain mb-2 line-clamp-2 group-hover:text-primary transition-colors">{course.title}</h3>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-3">
                    <img src={course.instructor.avatar} alt={course.instructor.name} className="w-8 h-8 rounded-full" />
                    <span className="text-sm font-medium text-textMain">{course.instructor.name}</span>
                  </div>
                  <Link to="/portal" className="text-primary p-2 rounded-full hover:bg-primary/10 transition-colors">
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="#courses" className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors">
            View All Courses <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}

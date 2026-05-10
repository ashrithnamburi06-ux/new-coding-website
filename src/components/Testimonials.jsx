import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Emily Chen',
    role: 'Computer Science Student',
    content: 'EduNext completely transformed how I learn. The live sessions are incredible, and the dashboard makes it so easy to stay on top of my assignments.',
    avatar: 'https://i.pravatar.cc/150?u=emily',
    rating: 5
  },
  {
    id: 2,
    name: 'Michael Rodriguez',
    role: 'Parent',
    content: 'As a parent, I love the progress tracking. I can easily see how my son is doing, and he genuinely enjoys the interactive classes. Highly recommended!',
    avatar: 'https://i.pravatar.cc/150?u=michael',
    rating: 5
  },
  {
    id: 3,
    name: 'Sarah Jenkins',
    role: 'High School Senior',
    content: 'The mentors here are top-notch. They explain complex topics in a way that just makes sense. The Apple-like clean interface is a huge bonus.',
    avatar: 'https://i.pravatar.cc/150?u=sarahj',
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-textMain mb-4">Loved By Students & Parents</h2>
          <p className="text-textSub text-lg max-w-2xl mx-auto">Don't just take our word for it. Here is what our community has to say about their learning journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex text-yellow-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < t.rating ? "currentColor" : "none"} className={i >= t.rating ? "text-gray-300" : ""} />
                ))}
              </div>
              <p className="text-textMain text-lg mb-8 leading-relaxed">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-textMain">{t.name}</h4>
                  <p className="text-sm text-textSub">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

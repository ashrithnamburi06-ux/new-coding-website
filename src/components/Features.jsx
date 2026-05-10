import { motion } from 'framer-motion';
import { Video, Cpu, Activity, Download, Layout, Target } from 'lucide-react';

const features = [
  {
    icon: <Video size={24} />,
    title: 'Live Interactive Classes',
    description: 'Engage with expert mentors in real-time. Ask questions and collaborate with peers.',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: <Cpu size={24} />,
    title: 'AI-Assisted Learning',
    description: 'Personalized learning paths adapted to your pace and style using advanced AI.',
    color: 'bg-purple-50 text-purple-600'
  },
  {
    icon: <Activity size={24} />,
    title: 'Progress Tracking',
    description: 'Detailed analytics and insights to monitor your growth and identify areas for improvement.',
    color: 'bg-green-50 text-green-600'
  },
  {
    icon: <Download size={24} />,
    title: 'Downloadable Materials',
    description: 'Access high-quality resources, notes, and assignments anytime, offline.',
    color: 'bg-orange-50 text-orange-600'
  },
  {
    icon: <Layout size={24} />,
    title: 'Recorded Sessions',
    description: 'Never miss a class. All live sessions are recorded and available in your portal.',
    color: 'bg-pink-50 text-pink-600'
  },
  {
    icon: <Target size={24} />,
    title: 'Assignments & Projects',
    description: 'Practical, hands-on projects to ensure you apply what you learn.',
    color: 'bg-indigo-50 text-indigo-600'
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-textMain mb-4">Why Choose EduNext?</h2>
          <p className="text-textSub text-lg">We provide a comprehensive ecosystem designed to make learning engaging, effective, and deeply personalized.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-white border border-gray-100 hover:shadow-xl hover:border-transparent transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-textMain mb-3">{feature.title}</h3>
              <p className="text-textSub leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';

const stats = [
  { id: 1, label: 'Active Students', value: '10,000+' },
  { id: 2, label: 'Expert Mentors', value: '500+' },
  { id: 3, label: 'Average Rating', value: '4.9/5' },
  { id: 4, label: 'Courses Completed', value: '50,000+' },
];

export default function Trust() {
  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center px-4"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm font-medium text-textSub">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

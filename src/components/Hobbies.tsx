import { motion } from 'motion/react';
import { Tv, Music, BookOpen, Cpu } from 'lucide-react';

export function Hobbies() {
  const hobbies = [
    { icon: Tv, label: 'Content Consumption', gradient: 'from-rose-500 to-pink-500' },
    { icon: Music, label: 'Music', gradient: 'from-purple-500 to-violet-500' },
    { icon: BookOpen, label: 'Reading', gradient: 'from-blue-500 to-cyan-500' },
    { icon: Cpu, label: 'Exploring Tech', gradient: 'from-emerald-500 to-teal-500' }
  ];

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
              Interests & Hobbies
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Beyond the code, exploring life's passions</p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={hobby.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${hobby.gradient} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity duration-500`} />
              <div className="relative bg-black/60 backdrop-blur-md border border-slate-800/50 rounded-2xl p-8 hover:border-slate-700 transition-all duration-300 text-center aspect-square flex flex-col items-center justify-center">
                <div className={`p-4 bg-gradient-to-br ${hobby.gradient} rounded-2xl mb-4`}>
                  <hobby.icon className="w-8 h-8 text-white" />
                </div>
                <p className="text-slate-300 font-medium">{hobby.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
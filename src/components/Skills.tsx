import { motion } from 'motion/react';
import { Code2, Database, Presentation, Users } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      title: 'Technical',
      icon: Code2,
      gradient: 'from-cyan-500 to-blue-500',
      skills: ['HTML / CSS', 'C / C++', 'MongoDB']
    },
    {
      title: 'Professional',
      icon: Presentation,
      gradient: 'from-violet-500 to-purple-500',
      skills: ['Pitching', 'Presentation', 'Team Management']
    }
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
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-slate-400 text-lg">A versatile blend of technical and soft skills</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${category.gradient} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-500`} />
              <div className="relative bg-black/60 backdrop-blur-md border border-slate-800/50 rounded-2xl p-8 hover:border-slate-700 transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 bg-gradient-to-br ${category.gradient} rounded-xl`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-100">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: (catIndex * 0.1) + (index * 0.05) }}
                      className={`px-4 py-2 bg-gradient-to-r ${category.gradient} bg-opacity-10 border border-slate-700 rounded-full text-sm font-medium text-slate-200 hover:border-opacity-50 hover:bg-opacity-20 transition-all`}
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
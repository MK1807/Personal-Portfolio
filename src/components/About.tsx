import { motion } from 'motion/react';
import { GraduationCap, BookOpen, IdCard } from 'lucide-react';

export function About() {
  const academicInfo = [
    {
      icon: GraduationCap,
      label: 'Institute',
      value: 'Symbiosis International University',
      link: 'https://sitnagpur.edu.in/faculty-profile'
    },
    {
      icon: BookOpen,
      label: 'Program',
      value: 'BTech – 1st Year',
      link: 'https://sitnagpur.edu.in/images/pdf/Programme_Structure_Batch_2025_29_Version2.pdf'
    },
    {
      icon: IdCard,
      label: 'PRN',
      value: '25070521345',
      link: null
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
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Academic Profile
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Building the foundation for a strong technical career</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {academicInfo.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block bg-black/60 backdrop-blur-md border border-slate-800/50 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 cursor-pointer"
                >
                  <div className="mb-4 p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl w-fit">
                    <item.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <p className="text-sm text-slate-500 mb-2">{item.label}</p>
                  <p className="text-lg font-semibold text-slate-200">{item.value}</p>
                </a>
              ) : (
                <div className="relative bg-black/60 backdrop-blur-md border border-slate-800/50 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300">
                  <div className="mb-4 p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl w-fit">
                    <item.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <p className="text-sm text-slate-500 mb-2">{item.label}</p>
                  <p className="text-lg font-semibold text-slate-200">{item.value}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
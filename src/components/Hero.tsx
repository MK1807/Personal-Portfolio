import { motion } from 'motion/react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import profileImg from 'figma:asset/7fb3b90b5b8aadb47704da0ce5bc0e305de56765.png';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">
      {/* Ambient background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 -left-48 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-48 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="relative inline-block mb-8">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full blur-xl opacity-50"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <div className="relative w-32 h-32 rounded-full border-2 border-cyan-400/50 overflow-hidden bg-black/60 backdrop-blur-md">
              <img
                src={profileImg}
                alt="Mohit Khandal"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <motion.h1
            className="text-7xl font-bold mb-4 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              MOHIT KHANDAL
            </span>
          </motion.h1>

          <motion.div
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="text-xl text-slate-300">BTech 1st Year</span>
            <span className="text-slate-600">|</span>
            <span className="text-xl text-slate-300">Aspiring Full-Stack Developer</span>
          </motion.div>

          <motion.p
            className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Crafting innovative solutions through code. Passionate about building impactful 
            applications that solve real-world problems. Winner of multiple hackathons, aspiring 
            and deeply passionate about full-stack development with a strong drive for technical excellence.
          </motion.p>
        </motion.div>

        <motion.div
          className="flex gap-4 justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <button
            onClick={scrollToProjects}
            className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-semibold overflow-hidden transition-all hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105"
          >
            <span className="relative z-10">View Projects</span>
          </button>
          <button
            onClick={scrollToContact}
            className="px-8 py-4 border border-slate-700 rounded-full font-semibold hover:border-violet-500 hover:bg-violet-500/10 transition-all hover:scale-105"
          >
            Contact Me
          </button>
        </motion.div>

        <motion.div
          className="flex gap-4 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <a
            href="https://github.com/MK1807"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-slate-700 rounded-full hover:border-cyan-400 hover:bg-cyan-400/10 transition-all"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/mohit-khandal-5793a9334/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-slate-700 rounded-full hover:border-blue-400 hover:bg-blue-400/10 transition-all"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=mohitkhandal25@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-slate-700 rounded-full hover:border-violet-400 hover:bg-violet-400/10 transition-all"
          >
            <Mail className="w-5 h-5" />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <ChevronDown className="w-6 h-6 text-slate-500" />
      </motion.div>
    </section>
  );
}
import { motion } from 'motion/react';
import { Phone, Mail, Github, Linkedin, Twitter } from 'lucide-react';

export function Contact() {
  const contactMethods = [
    {
      icon: Phone,
      label: 'Phone',
      value: '9699021426',
      href: 'tel:+919699021426',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'mohitkhandal25@gmail.com',
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=mohitkhandal25@gmail.com',
      gradient: 'from-cyan-500 to-blue-500'
    }
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/MK1807', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/mohit-khandal-5793a9334/', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' }
  ];

  return (
    <section id="contact" className="py-24 px-6 relative">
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
              Get In Touch
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Let's collaborate and build something amazing together</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.label}
              href={method.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative block"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${method.gradient} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity duration-500`} />
              <div className="relative bg-black/60 backdrop-blur-md border border-slate-800/50 rounded-2xl p-8 hover:border-slate-700 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className={`p-4 bg-gradient-to-br ${method.gradient} rounded-xl`}>
                    <method.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">{method.label}</p>
                    <p className="text-lg font-semibold text-slate-200">{method.value}</p>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-slate-500 mb-6">Connect with me on social media</p>
          <div className="flex gap-4 justify-center mb-12">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-4 border border-slate-800 rounded-full hover:border-cyan-500 hover:bg-cyan-500/10 transition-all hover:scale-110"
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-8">
            <p className="text-slate-500 text-sm">
              © 2026 Mohit Khandal. Crafted with passion and precision.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
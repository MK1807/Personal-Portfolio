import { motion } from 'motion/react';
import { ExternalLink, Building2 } from 'lucide-react';

export function Participation() {
  const externalEvents = [
    'Aarohi – VNIT',
    'Flagship 25 – VNIT',
    'Gen-E-Thon 3.0 – IITN',
    'TechMentroX Hackathon'
  ];

  const internalEvents = [
    { name: 'Stranger Tech – CSI SITN', badge: 'Winner' },
    { name: 'Technova – CSI SITN', badge: 'Winner' },
    { name: 'Demon Slayer Tech – CSI SITN', badge: null },
    { name: 'Jumanji: Tales of Tech', badge: null },
    { name: 'Spin the Wheel – ACM', badge: null },
    { name: 'Bads of Bollywood – Data Cyclone', badge: null },
    { name: 'Byte Sized Battles – Competitive Club', badge: null }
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
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Event Participation
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Active involvement in technical competitions and hackathons</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* External Events */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-black/60 backdrop-blur-md border border-slate-800/50 rounded-2xl p-8 h-full hover:border-blue-500/50 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg">
                  <ExternalLink className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-slate-100">External Events</h3>
              </div>
              <div className="space-y-3">
                {externalEvents.map((event, index) => (
                  <motion.div
                    key={event}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors"
                  >
                    <div className="w-2 h-2 bg-blue-400 rounded-full" />
                    <span className="text-slate-300">{event}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Internal Events */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-black/60 backdrop-blur-md border border-slate-800/50 rounded-2xl p-8 h-full hover:border-violet-500/50 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-lg">
                  <Building2 className="w-5 h-5 text-violet-400" />
                </div>
                <h3 className="text-2xl font-bold text-slate-100">Internal Events (SITN)</h3>
              </div>
              <div className="space-y-3">
                {internalEvents.map((event, index) => (
                  <motion.div
                    key={event.name}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-violet-400 rounded-full" />
                      <span className="text-slate-300">{event.name}</span>
                    </div>
                    {event.badge && (
                      <span className="px-3 py-1 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full text-xs font-bold text-white">
                        {event.badge}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
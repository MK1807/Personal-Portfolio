import { motion } from 'motion/react';
import { Trophy, Award, Medal } from 'lucide-react';

export function Achievements() {
  const achievements = [
    {
      rank: '1st Runner Up',
      title: 'GeeksforGeeks Hackathon',
      description: 'Built a peer-to-peer micro-lending website with a complete backend and highly interactive frontend/UI',
      icon: Trophy,
      gradient: 'from-amber-500 to-orange-500',
      bgGradient: 'from-amber-500/10 to-orange-500/10',
      link: 'https://www.geeksforgeeks.org/?_gl=1*h565m0*_up*MQ..*_gs*MQ..&gclid=Cj0KCQiA1JLLBhCDARIsAAVfy7i5N0ylxzRzoqH4roxBtG5oqGKGZqq61GXLQclEa_drj78aLGcx75QaAkZdEALw_wcB&gbraid=0AAAAAC9yBkAKn2F2t3SCPKPic2pWAM_EZ'
    },
    {
      rank: '1st Rank',
      title: 'Technova Hackathon / Ideathon',
      description: 'Built a food waste management platform connecting restaurants and dining outlets with NGOs',
      organization: 'Organized by CSI',
      icon: Award,
      gradient: 'from-cyan-500 to-blue-500',
      bgGradient: 'from-cyan-500/10 to-blue-500/10',
      link: null
    },
    {
      rank: '2nd Runner Up',
      title: 'Stranger Tech Event',
      description: 'Recognized for strong team tech knowledge and execution',
      organization: 'Organized by CSI',
      icon: Medal,
      gradient: 'from-violet-500 to-purple-500',
      bgGradient: 'from-violet-500/10 to-purple-500/10',
      link: null
    }
  ];

  return (
    <section id="achievements" className="py-24 px-6 relative">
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
              Achievements
            </span>
          </h2>
          <p className="text-slate-400 text-lg">Recognition for innovation and technical excellence</p>
        </motion.div>

        <div className="grid md:grid-cols-1 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${achievement.bgGradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              {achievement.link ? (
                <a
                  href={achievement.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block bg-black/60 backdrop-blur-md border border-slate-800/50 rounded-2xl p-8 hover:border-slate-700 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-start gap-6">
                    <div className={`p-4 bg-gradient-to-br ${achievement.gradient} rounded-xl shrink-0`}>
                      <achievement.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-2xl font-bold text-slate-100 mb-1">{achievement.title}</h3>
                          {achievement.organization && (
                            <p className="text-sm text-slate-500">{achievement.organization}</p>
                          )}
                        </div>
                        <div className={`px-4 py-2 bg-gradient-to-r ${achievement.gradient} rounded-full text-sm font-bold text-white shrink-0`}>
                          {achievement.rank}
                        </div>
                      </div>
                      <p className="text-slate-400 leading-relaxed">{achievement.description}</p>
                    </div>
                  </div>
                </a>
              ) : (
                <div className="relative bg-black/60 backdrop-blur-md border border-slate-800/50 rounded-2xl p-8 hover:border-slate-700 transition-all duration-300">
                  <div className="flex items-start gap-6">
                    <div className={`p-4 bg-gradient-to-br ${achievement.gradient} rounded-xl shrink-0`}>
                      <achievement.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-2xl font-bold text-slate-100 mb-1">{achievement.title}</h3>
                          {achievement.organization && (
                            <p className="text-sm text-slate-500">{achievement.organization}</p>
                          )}
                        </div>
                        <div className={`px-4 py-2 bg-gradient-to-r ${achievement.gradient} rounded-full text-sm font-bold text-white shrink-0`}>
                          {achievement.rank}
                        </div>
                      </div>
                      <p className="text-slate-400 leading-relaxed">{achievement.description}</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
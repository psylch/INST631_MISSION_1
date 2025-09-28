import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const BalanceView: React.FC = () => {
  const [showTherapeutic, setShowTherapeutic] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const responsibilities = [
    {
      icon: '🎯',
      title: 'Active Critical Engagement',
      description: 'Rather than passive labeling'
    },
    {
      icon: '⚖️', 
      title: 'Stricter Regulation',
      description: 'Establish industry standards'
    },
    {
      icon: '🤝',
      title: 'Interdisciplinary Collaboration',
      description: 'Combining technology with cognitive science'
    }
  ]

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Double-Edged Sword Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 tracking-wide">
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Double-Edged Sword
            </span>
          </h2>
          <p className="text-xl md:text-2xl font-mono font-medium text-gray-300 max-w-4xl mx-auto leading-relaxed tracking-wider">
            The power to alter memory brings both profound risks and therapeutic potential. We must use this technology responsibly.
          </p>
        </motion.div>

        {/* Balance Visualization */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Risks */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-red-400 mb-4">Risks</h3>
              <div className="w-24 h-1 bg-red-400 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-6">
              {[
                { icon: '⚖️', title: 'Wrongful Convictions', desc: 'False testimony in court' },
                { icon: '📢', title: 'Mass Misinformation', desc: 'Societal cognitive distortion' },
                { icon: '🎭', title: 'Social Bias Reinforcement', desc: 'Deepening existing stereotypes' }
              ].map((risk, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.2 }}
                  className="bg-red-600/10 border border-red-500/30 rounded-lg p-6 hover:border-red-400/50 transition-colors"
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{risk.icon}</div>
                    <div>
                      <h4 className="text-lg font-semibold text-red-400 mb-2">{risk.title}</h4>
                      <p className="text-gray-300 text-sm">{risk.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Opportunities */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="space-y-8"
          >
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-green-400 mb-4">Opportunities</h3>
              <div className="w-24 h-1 bg-green-400 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-6">
              <motion.button
                onClick={() => setShowTherapeutic(!showTherapeutic)}
                className="w-full bg-green-600/10 border border-green-500/30 rounded-lg p-6 hover:border-green-400/50 transition-colors text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">🧠</div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-green-400 mb-2">PTSD Therapeutic Memory Reconstruction</h4>
                    <p className="text-gray-300 text-sm mb-3">Self-esteem enhancement under ethical supervision</p>
                    <div className="text-xs text-green-300 flex items-center">
                      <span>Click to view therapeutic process</span>
                      <motion.span
                        animate={{ rotate: showTherapeutic ? 90 : 0 }}
                        className="ml-2"
                      >
                        →
                      </motion.span>
                    </div>
                  </div>
                </div>
              </motion.button>

              <AnimatePresence>
                {showTherapeutic && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-green-600/5 border border-green-500/20 rounded-lg p-6 overflow-hidden"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-3 bg-red-600/20 rounded-full flex items-center justify-center">
                          <span className="text-2xl">💔</span>
                        </div>
                        <h5 className="text-sm font-medium text-red-300 mb-2">Trauma State</h5>
                        <p className="text-xs text-gray-400">Negative memory cycles</p>
                      </div>
                      
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-3 bg-green-600/20 rounded-full flex items-center justify-center">
                          <span className="text-2xl">💚</span>
                        </div>
                        <h5 className="text-sm font-medium text-green-300 mb-2">Healing State</h5>
                        <p className="text-xs text-gray-400">Positive memory reconstruction</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-green-500/20">
                      <p className="text-xs text-gray-300 text-center">
                        Under professional supervision, AI technology can help reframe traumatic memories, creating new possibilities for healing
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="bg-green-600/10 border border-green-500/30 rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">🎓</div>
                  <div>
                    <h4 className="text-lg font-semibold text-green-400 mb-2">Educational Enhancement</h4>
                    <p className="text-gray-300 text-sm">Immersive historical experiences and learning</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Our Responsibility Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center space-y-12"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 tracking-wide">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
                Our Responsibility: Building Defenses
              </span>
            </h2>
            <p className="text-xl font-mono font-medium text-gray-300 max-w-4xl mx-auto leading-relaxed tracking-wider">
              We call attention to the following aspects:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {responsibilities.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1 + index * 0.2 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 blur-xl rounded-full group-hover:blur-2xl transition-all duration-300"></div>
                
                <div className="relative bg-slate-800/50 backdrop-blur-sm border border-blue-500/30 rounded-xl p-8 hover:border-blue-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-500/25">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-blue-400 mb-3">{item.title}</h3>
                  <p className="text-gray-300 text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 border border-purple-500/30 rounded-2xl p-8 max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="text-4xl mr-4">🌟</div>
              <h3 className="text-2xl font-serif font-bold text-purple-400 tracking-wide">Future Vision</h3>
            </div>
            <p className="text-lg text-gray-300 leading-relaxed">
              Through deep collaboration between technology and cognitive science, we can protect human memory integrity while
              harnessing AI technology's therapeutic potential. The key lies in establishing transparent, responsible development and application frameworks.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default BalanceView
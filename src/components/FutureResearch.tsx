import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const FutureResearch: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedDirection, setSelectedDirection] = useState<string | null>(null)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  const researchDirections = [
    {
      id: "longitudinal",
      title: "Long-term Exposure Effects",
      shortTitle: "Longitudinal Studies",
      description: "Investigate the persistence and cumulative effects of AI-induced false memories over extended periods",
      challenges: [
        "Memory consolidation over time",
        "Repeated exposure accumulation",
        "Real-world intervention timing"
      ],
      methods: [
        "Multi-session experiments spanning weeks/months",
        "Ecological momentary assessment",
        "Natural exposure tracking through apps"
      ],
      implications: "Understanding how AI manipulation compounds over time and whether effects can be reversed",
      icon: "⏳",
      color: "from-amber-400 to-orange-500",
      timeframe: "6-24 months"
    },
    {
      id: "personal",
      title: "Personal Content Manipulation",
      shortTitle: "Personal Photos",
      description: "Explore how AI editing of participants' personal photographs affects autobiographical memory",
      challenges: [
        "Ethical considerations with personal content",
        "Individual memory variation",
        "Emotional attachment factors"
      ],
      methods: [
        "Participant-provided photo editing",
        "Family/friend photo modifications",
        "Consent-based memory probing"
      ],
      implications: "Personal memories may be even more vulnerable to AI manipulation than generic content",
      icon: "📷",
      color: "from-blue-400 to-cyan-500",
      timeframe: "3-6 months"
    },
    {
      id: "multimodal",
      title: "Multimodal AI Integration",
      shortTitle: "Audio & Text",
      description: "Examine synergistic effects of AI-generated audio, text, and visual content on memory formation",
      challenges: [
        "Cross-modal interaction complexity",
        "Real-time deepfake audio",
        "Narrative coherence maintenance"
      ],
      methods: [
        "AI voice cloning experiments",
        "Synthetic news article generation",
        "Combined sensory manipulation"
      ],
      implications: "Multimodal AI may create exponentially more convincing false memories",
      icon: "🎭",
      color: "from-purple-400 to-pink-500",
      timeframe: "12-18 months"
    },
    {
      id: "intervention",
      title: "Protective Interventions",
      shortTitle: "Defense Strategies",
      description: "Develop and test cognitive and technological defenses against AI-induced memory manipulation",
      challenges: [
        "Balancing awareness without paranoia",
        "Technical detection limitations",
        "User experience considerations"
      ],
      methods: [
        "Media literacy training programs",
        "AI detection tool integration",
        "Critical thinking interventions"
      ],
      implications: "Creating sustainable protection strategies for society",
      icon: "🛡️",
      color: "from-green-400 to-emerald-500",
      timeframe: "Ongoing"
    }
  ]

  const currentChallenges = [
    {
      challenge: "Ethical Boundaries",
      description: "Balancing scientific inquiry with participant wellbeing",
      icon: "⚖️"
    },
    {
      challenge: "Technological Arms Race",
      description: "AI editing capabilities evolving faster than research",
      icon: "🏃‍♂️"
    },
    {
      challenge: "Real-world Validation",
      description: "Translating laboratory findings to natural settings",
      icon: "🌍"
    },
    {
      challenge: "Cross-cultural Differences",
      description: "Memory susceptibility variations across populations",
      icon: "🌐"
    }
  ]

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

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 tracking-wide">
            <span className="bg-gradient-to-r from-violet-400 to-purple-500 bg-clip-text text-transparent">
              Future Research Horizons
            </span>
          </h2>
          <p className="text-xl md:text-2xl font-mono font-medium text-gray-300 max-w-4xl mx-auto leading-relaxed tracking-wider">
            Expanding our understanding of AI's impact on human cognition and developing protective strategies
          </p>
        </motion.div>

        {/* Research Direction Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {researchDirections.map((direction, index) => (
            <motion.div
              key={direction.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="relative group"
              onMouseEnter={() => setHoveredCard(direction.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Background glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${direction.color} opacity-0 group-hover:opacity-20 blur-xl rounded-xl transition-opacity duration-500`}></div>

              <div className={`relative bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border-2 transition-all duration-300 cursor-pointer ${
                selectedDirection === direction.id
                  ? 'border-violet-400 shadow-lg shadow-violet-400/25'
                  : hoveredCard === direction.id
                  ? 'border-violet-400/70 shadow-md shadow-violet-400/15'
                  : 'border-gray-600/30 hover:border-violet-400/50'
              }`}
              onClick={() => setSelectedDirection(
                selectedDirection === direction.id ? null : direction.id
              )}
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${direction.color} flex items-center justify-center text-3xl flex-shrink-0`}>
                    {direction.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">{direction.title}</h3>
                      <span className="text-xs text-violet-400 font-mono bg-violet-400/10 px-2 py-1 rounded">
                        {direction.timeframe}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{direction.description}</p>
                  </div>
                </div>

                <AnimatePresence>
                  {selectedDirection === direction.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                      className="border-t border-gray-600/30 pt-6 mt-6 space-y-6"
                    >
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-semibold text-orange-400 mb-3 flex items-center">
                            <span className="mr-2">⚠️</span>Key Challenges
                          </h4>
                          <ul className="space-y-2">
                            {direction.challenges.map((challenge, idx) => (
                              <li key={idx} className="text-sm text-gray-300 flex items-start">
                                <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                {challenge}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-green-400 mb-3 flex items-center">
                            <span className="mr-2">🔬</span>Research Methods
                          </h4>
                          <ul className="space-y-2">
                            {direction.methods.map((method, idx) => (
                              <li key={idx} className="text-sm text-gray-300 flex items-start">
                                <span className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                {method}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="bg-violet-600/10 border border-violet-500/30 rounded-lg p-4">
                        <h4 className="text-sm font-semibold text-violet-400 mb-2 flex items-center">
                          <span className="mr-2">💡</span>Expected Impact
                        </h4>
                        <p className="text-sm text-gray-300">{direction.implications}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between mt-6">
                  <span className="text-sm text-gray-400">Click to explore details</span>
                  <motion.div
                    animate={{ rotate: selectedDirection === direction.id ? 180 : 0 }}
                    className="text-violet-400"
                  >
                    ↓
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Current Challenges */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-20"
        >
          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center tracking-wide">
            <span className="bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
              Current Research Challenges
            </span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentChallenges.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                className="bg-red-600/10 border border-red-500/30 rounded-lg p-6 hover:border-red-400/50 transition-colors group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-lg font-semibold text-red-400 mb-3">{item.challenge}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-violet-600/10 to-purple-600/10 border border-violet-500/30 rounded-2xl p-12 max-w-5xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <div className="text-5xl mr-4">🚀</div>
              <h3 className="text-3xl font-serif font-bold text-violet-400 tracking-wide">The Road Ahead</h3>
            </div>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
              As AI technology continues to evolve at breakneck speed, our research must adapt and anticipate
              new forms of memory manipulation. The future of human cognition depends on our ability to understand
              and defend against these emerging threats while harnessing AI's positive potential.
            </p>

            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="bg-violet-600/10 rounded-lg p-6">
                <div className="text-3xl mb-3">🤝</div>
                <h4 className="text-lg font-semibold text-violet-400 mb-2">Interdisciplinary Collaboration</h4>
                <p className="text-sm text-gray-300">Cognitive science, computer science, and ethics working together</p>
              </div>
              <div className="bg-violet-600/10 rounded-lg p-6">
                <div className="text-3xl mb-3">🌐</div>
                <h4 className="text-lg font-semibold text-violet-400 mb-2">Global Research Network</h4>
                <p className="text-sm text-gray-300">Cross-cultural studies to understand universal vulnerabilities</p>
              </div>
              <div className="bg-violet-600/10 rounded-lg p-6">
                <div className="text-3xl mb-3">⚡</div>
                <h4 className="text-lg font-semibold text-violet-400 mb-2">Rapid Response Framework</h4>
                <p className="text-sm text-gray-300">Keeping pace with technological developments in real-time</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => {
          const initialX = Math.random() * 100;
          const initialY = Math.random() * 100;
          return (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-violet-400/40 rounded-full"
              animate={{
                y: [-20, window.innerHeight + 20],
                x: [initialX + '%', (initialX + (Math.random() - 0.5) * 40) + '%'],
                opacity: [0, 0.7, 0.7, 0]
              }}
              transition={{
                duration: Math.random() * 12 + 18,
                repeat: Infinity,
                delay: Math.random() * 8,
                ease: "linear"
              }}
              style={{
                left: initialX + '%',
                top: initialY + '%'
              }}
            />
          );
        })}
      </div>
    </section>
  )
}

export default FutureResearch
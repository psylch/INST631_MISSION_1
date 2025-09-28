import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const ResearchBackground: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [currentQuote, setCurrentQuote] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  const quotes = [
    {
      text: "If there was a device that could help you reframe your worst day to be more positive, would you use it?",
      author: "Opening Question",
      highlight: "This is no longer science fiction."
    },
    {
      text: "Human memory is extremely malleable.",
      author: "Elizabeth Loftus",
      highlight: "Visual stimuli and wording can create completely false childhood memories."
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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 py-20 relative"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 tracking-wide">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
              Research Background
            </span>
          </h2>
          <p className="text-xl md:text-2xl font-mono font-medium text-gray-300 max-w-4xl mx-auto leading-relaxed tracking-wider">
            From "Eternal Sunshine" to Reality: How AI is Reshaping Human Memory
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Thought-provoking Quote */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-cyan-500/30">
              <div className="absolute top-4 left-4">
                <div className="w-8 h-8 bg-cyan-400/20 rounded-full flex items-center justify-center">
                  <span className="text-cyan-400 text-lg">💭</span>
                </div>
              </div>

              <motion.div
                key={currentQuote}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="pt-4"
              >
                <blockquote className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-6 font-serif italic">
                  "{quotes[currentQuote].text}"
                </blockquote>
                <div className="flex items-center justify-between">
                  <cite className="text-cyan-400 font-medium">
                    — {quotes[currentQuote].author}
                  </cite>
                  <div className="flex space-x-2">
                    {quotes.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentQuote ? 'bg-cyan-400' : 'bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-cyan-300 mt-4 text-sm font-medium">
                  {quotes[currentQuote].highlight}
                </p>
              </motion.div>
            </div>

            {/* Movie Reference */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="bg-purple-600/10 border border-purple-500/30 rounded-lg p-6"
            >
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-2xl">🎬</span>
                <h3 className="text-lg font-semibold text-purple-400">From Fiction to Reality</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                What seemed like science fiction in "Eternal Sunshine of the Spotless Mind" is now possible
                through AI image and video editing technology. The power to modify memories is literally
                in our pockets.
              </p>
            </motion.div>
          </motion.div>

          {/* Right side - Research Evolution */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-blue-400 tracking-wide">
                The Evolution of Memory Manipulation
              </h3>

              {/* Timeline */}
              <div className="space-y-6">
                {[
                  {
                    period: "1970s-2000s",
                    title: "Elizabeth Loftus's Pioneering Research",
                    description: "Demonstrated that human memory is malleable through careful, manual manipulation of visual stimuli and suggestive questioning.",
                    icon: "🧠",
                    color: "from-yellow-400 to-orange-500"
                  },
                  {
                    period: "2010s",
                    title: "Digital Image Editing Era",
                    description: "Photoshop and digital tools allowed manual editing, but required skill and time to create convincing false memories.",
                    icon: "🖥️",
                    color: "from-green-400 to-blue-500"
                  },
                  {
                    period: "2020s+",
                    title: "AI Automation Revolution",
                    description: "AI enables unprecedented scale and sophistication in memory manipulation, making it accessible to anyone with a smartphone.",
                    icon: "🤖",
                    color: "from-red-400 to-purple-500"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.7 + index * 0.2 }}
                    className="relative pl-12"
                  >
                    {/* Timeline line */}
                    {index < 2 && (
                      <div className="absolute left-6 top-16 w-0.5 h-16 bg-gradient-to-b from-gray-400 to-gray-600"></div>
                    )}

                    {/* Timeline dot */}
                    <div className={`absolute left-4 top-6 w-4 h-4 rounded-full bg-gradient-to-r ${item.color}`}></div>

                    <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-600/30 hover:border-blue-400/50 transition-colors">
                      <div className="flex items-center space-x-3 mb-3">
                        <span className="text-2xl">{item.icon}</span>
                        <div>
                          <span className="text-xs text-gray-400 font-mono">{item.period}</span>
                          <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                        </div>
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Research Questions Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-12 tracking-wide">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
              Core Research Questions
            </span>
          </h3>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                question: "Do AI-edited images and videos affect individuals' memories of past events?",
                context: "Primary Research Question",
                icon: "❓"
              },
              {
                question: "Do AI-generated videos further amplify false memory formation compared to static images?",
                context: "Dynamic Content Impact",
                icon: "🎥"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.4 + index * 0.2 }}
                className="bg-gradient-to-br from-emerald-600/10 to-cyan-600/10 border border-emerald-500/30 rounded-xl p-8 hover:border-emerald-400/50 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <span className="text-sm text-emerald-400 font-mono font-medium mb-3 block">
                  {item.context}
                </span>
                <p className="text-lg text-gray-200 leading-relaxed font-serif">
                  {item.question}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => {
          const initialX = Math.random() * 100;
          const initialY = Math.random() * 100;
          return (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-cyan-400/30 rounded-full"
              animate={{
                y: [-20, window.innerHeight + 20],
                x: [initialX + '%', (initialX + (Math.random() - 0.5) * 30) + '%'],
                opacity: [0, 0.6, 0.6, 0]
              }}
              transition={{
                duration: Math.random() * 10 + 15,
                repeat: Infinity,
                delay: Math.random() * 5,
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

export default ResearchBackground
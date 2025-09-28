import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Methodology: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const [selectedEditType, setSelectedEditType] = useState<string | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  const experimentalSteps = [
    {
      step: 1,
      title: "Baseline Memory Formation",
      duration: "2 minutes",
      description: "Participants view 24 original images to establish baseline memories",
      icon: "📸",
      color: "from-blue-400 to-cyan-500",
      details: "Carefully selected images representing various scenes, people, and objects"
    },
    {
      step: 2,
      title: "Distractor Task",
      duration: "2 minutes",
      description: "Pac-Man game to prevent active memory consolidation",
      icon: "🎮",
      color: "from-yellow-400 to-orange-500",
      details: "A neutral cognitive task to separate memory formation from testing"
    },
    {
      step: 3,
      title: "Critical Exposure",
      duration: "2 minutes",
      description: "Random assignment to one of four stimulus conditions",
      icon: "🎯",
      color: "from-purple-400 to-pink-500",
      details: "Participants exposed to either original or AI-modified content"
    },
    {
      step: 4,
      title: "Memory Testing",
      duration: "5-10 minutes",
      description: "24 questions about original image details with confidence ratings",
      icon: "🧠",
      color: "from-green-400 to-emerald-500",
      details: "Confidence measured on 1-7 scale for each memory report"
    }
  ]

  const editTypes = [
    {
      id: "people",
      title: "People Editing",
      description: "Facial expressions, emotions, age, appearance modifications",
      example: "Changing a neutral expression to a smile, aging characters",
      impact: "Highest absolute number of false memories",
      icon: "👤",
      color: "from-red-400 to-rose-500"
    },
    {
      id: "environment",
      title: "Environment Editing",
      description: "Time of day, weather, lighting, background modifications",
      example: "Sunny day to rainy, daytime to nighttime transformations",
      impact: "Highest relative increase (up to 2.6× vs control)",
      icon: "🌅",
      color: "from-green-400 to-emerald-500"
    },
    {
      id: "objects",
      title: "Object Editing",
      description: "Adding, removing, or modifying objects in scenes",
      example: "Adding military vehicles, changing civilian to emergency contexts",
      impact: "Moderate but consistent memory distortion",
      icon: "🚗",
      color: "from-blue-400 to-cyan-500"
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
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % experimentalSteps.length)
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [isVisible])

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
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Research Methodology
            </span>
          </h2>
          <p className="text-xl md:text-2xl font-mono font-medium text-gray-300 max-w-4xl mx-auto leading-relaxed tracking-wider">
            Rigorous experimental design mimicking real-world AI exposure scenarios
          </p>
        </motion.div>

        {/* Study Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          <div className="text-center bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
            <div className="text-4xl mb-4">👥</div>
            <div className="text-3xl font-bold text-purple-400 mb-2">200</div>
            <p className="text-gray-300">Participants</p>
            <p className="text-sm text-gray-400 mt-2">4 groups of 50 each</p>
          </div>
          <div className="text-center bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
            <div className="text-4xl mb-4">📱</div>
            <div className="text-3xl font-bold text-purple-400 mb-2">Real-world</div>
            <p className="text-gray-300">Simulation</p>
            <p className="text-sm text-gray-400 mt-2">Social media & news exposure</p>
          </div>
          <div className="text-center bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
            <div className="text-4xl mb-4">🔬</div>
            <div className="text-3xl font-bold text-purple-400 mb-2">Controlled</div>
            <p className="text-gray-300">Environment</p>
            <p className="text-sm text-gray-400 mt-2">Randomized conditions</p>
          </div>
        </motion.div>

        {/* Experimental Process Flow */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Left side - Process Steps */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h3 className="text-3xl font-serif font-bold mb-8 text-purple-400 tracking-wide">
              Experimental Process
            </h3>

            <div className="space-y-6">
              {experimentalSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className={`relative cursor-pointer transition-all duration-300 ${
                    activeStep === index ? 'scale-105' : 'hover:scale-102'
                  }`}
                  onClick={() => setActiveStep(index)}
                >
                  {/* Connection line */}
                  {index < experimentalSteps.length - 1 && (
                    <div className="absolute left-6 top-20 w-0.5 h-12 bg-gradient-to-b from-purple-400 to-gray-600"></div>
                  )}

                  <div className={`relative bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border-2 transition-all duration-300 ${
                    activeStep === index
                      ? 'border-purple-400 shadow-lg shadow-purple-400/25'
                      : 'border-gray-600/30 hover:border-purple-400/50'
                  }`}>
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                        {step.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-xl font-semibold text-white">{step.title}</h4>
                          <span className="text-sm text-purple-400 font-mono bg-purple-400/10 px-2 py-1 rounded">
                            {step.duration}
                          </span>
                        </div>
                        <p className="text-gray-300 mb-2">{step.description}</p>
                        <p className="text-sm text-gray-400">{step.details}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Process Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex items-center justify-center"
          >
            <div className="relative">
              <motion.div
                className="w-80 h-80 rounded-full border-4 border-purple-400/30 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-60 h-60 rounded-full bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-2 border-purple-500/50 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.5 }}
                      className="text-center"
                    >
                      <div className="text-6xl mb-4">{experimentalSteps[activeStep].icon}</div>
                      <h4 className="text-xl font-bold text-purple-400 mb-2">
                        Step {experimentalSteps[activeStep].step}
                      </h4>
                      <p className="text-gray-300 text-sm">
                        {experimentalSteps[activeStep].title}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Progress indicators */}
              <div className="absolute inset-0 flex items-center justify-center">
                {experimentalSteps.map((_, index) => (
                  <motion.div
                    key={index}
                    className={`absolute w-4 h-4 rounded-full transition-colors ${
                      index === activeStep ? 'bg-purple-400' : 'bg-gray-600'
                    }`}
                    style={{
                      transform: `rotate(${(index * 360) / experimentalSteps.length}deg) translateY(-150px)`
                    }}
                    animate={{
                      scale: index === activeStep ? 1.5 : 1
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* AI Editing Types */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center tracking-wide">
            <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              Types of AI Modifications
            </span>
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {editTypes.map((editType, index) => (
              <motion.div
                key={editType.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.1 + index * 0.2 }}
                className={`cursor-pointer transition-all duration-300 ${
                  selectedEditType === editType.id ? 'scale-105' : 'hover:scale-102'
                }`}
                onClick={() => setSelectedEditType(
                  selectedEditType === editType.id ? null : editType.id
                )}
              >
                <div className={`bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border-2 transition-all duration-300 ${
                  selectedEditType === editType.id
                    ? 'border-green-400 shadow-lg shadow-green-400/25'
                    : 'border-gray-600/30 hover:border-green-400/50'
                }`}>
                  <div className="text-center mb-6">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${editType.color} flex items-center justify-center text-3xl`}>
                      {editType.icon}
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{editType.title}</h4>
                    <p className="text-gray-300 text-sm mb-4">{editType.description}</p>
                  </div>

                  <AnimatePresence>
                    {selectedEditType === editType.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-gray-600/30 pt-4 mt-4"
                      >
                        <div className="space-y-3">
                          <div>
                            <span className="text-sm text-green-400 font-medium">Example:</span>
                            <p className="text-sm text-gray-300">{editType.example}</p>
                          </div>
                          <div>
                            <span className="text-sm text-orange-400 font-medium">Impact:</span>
                            <p className="text-sm text-gray-300">{editType.impact}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="text-center mt-4">
                    <motion.div
                      animate={{ rotate: selectedEditType === editType.id ? 180 : 0 }}
                      className="inline-block text-green-400"
                    >
                      ↓
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key Insight Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-16 bg-gradient-to-r from-yellow-600/10 to-orange-600/10 border border-yellow-500/30 rounded-xl p-8 text-center"
        >
          <div className="flex items-center justify-center mb-4">
            <span className="text-3xl mr-3">💡</span>
            <h4 className="text-2xl font-serif font-bold text-yellow-400">Ecological Validity</h4>
          </div>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto mb-6">
            Our methodology deliberately mimics real-world exposure scenarios through social media feeds,
            news consumption, and AI filter applications like Google Photos' "Best Take." This ensures our
            findings reflect genuine cognitive vulnerabilities in everyday digital interactions.
          </p>

          {/* Interactive Simulation Button */}
          <motion.button
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              // Navigate to experiment simulation
              const simulationElement = document.getElementById('experiment-simulation');
              if (simulationElement) {
                simulationElement.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <span className="flex items-center space-x-2">
              <span>🧪</span>
              <span>Experience the Experiment</span>
              <span>→</span>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Methodology
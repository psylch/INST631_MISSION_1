import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const CountUp: React.FC<{ 
  end: number; 
  duration: number; 
  decimals?: number;
  suffix?: string;
  className?: string;
}> = ({ end, duration, decimals = 2, suffix = '', className = '' }) => {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(end * easeOutQuart)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, end, duration])

  return (
    <span ref={elementRef} className={className}>
      {count.toFixed(decimals)}{suffix}
    </span>
  )
}

const CoreFindings: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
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
            <span className="bg-gradient-to-r from-red-400 to-rose-500 bg-clip-text text-transparent">
              Key Findings
            </span>
          </h2>
          <p className="text-xl md:text-2xl font-mono font-medium text-gray-300 max-w-4xl mx-auto leading-relaxed tracking-wider">
            AI-edited media is a multiplier for false memories
          </p>
        </motion.div>

        {/* Statistics Cards - Centered Layout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto mb-12 md:mb-16 px-4"
        >
          <div className="relative">
            {/* Background glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-rose-500/20 blur-3xl rounded-full"></div>

            <div className="relative bg-slate-800/70 backdrop-blur-sm border border-red-500/30 rounded-xl p-6 md:p-8">
              <div className="text-center">
                <div className="text-5xl md:text-6xl lg:text-7xl font-bold mb-3 md:mb-4">
                  <CountUp
                    end={2.05}
                    duration={2}
                    decimals={2}
                    suffix="×"
                    className="bg-gradient-to-r from-red-400 to-rose-500 bg-clip-text text-transparent"
                  />
                </div>
                <p className="text-lg md:text-xl text-gray-300 mb-2 md:mb-3 font-medium">
                  False memory reports multiplier
                </p>
                <p className="text-xs md:text-sm text-gray-400">
                  Impact of most complex AI-edited content
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Background glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 blur-3xl rounded-full"></div>

            <div className="relative bg-slate-800/70 backdrop-blur-sm border border-green-500/30 rounded-xl p-6 md:p-8">
              <div className="text-center">
                <div className="text-5xl md:text-6xl lg:text-7xl font-bold mb-3 md:mb-4">
                  <CountUp
                    end={1.19}
                    duration={2}
                    decimals={2}
                    suffix="×"
                    className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent"
                  />
                </div>
                <p className="text-lg md:text-xl text-gray-300 mb-2 md:mb-3 font-medium">
                  Confidence in false memories increased
                </p>
                <p className="text-xs md:text-sm text-gray-400">
                  AI-edited images from AI-generated videos
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Brain Visualization - Full Width */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex justify-center mb-12 md:mb-16 px-4"
        >
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
            {/* Central brain image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-600/30 to-blue-600/30 border-2 border-purple-500/50 flex items-center justify-center">
                  <img
                    src="https://public.youware.com/users-website-assets/prod/ae6078eb-96b9-4849-b8c7-5bfb79d2299c/34063c1e7707408398158a7bdfc24686.jpg"
                    alt="AI Brain Neural Network"
                    className="w-[90%] h-[90%] object-cover rounded-full opacity-80"
                  />
                </div>

                {/* Pulsing rings */}
                {[1, 2, 3].map((ring) => (
                  <motion.div
                    key={ring}
                    className="absolute inset-0 border-2 border-red-400/30 rounded-full"
                    animate={{
                      scale: [1, 1.2 + ring * 0.1, 1],
                      opacity: [0.7, 0.3, 0.7]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: ring * 0.5
                    }}
                    style={{
                      left: `-${ring * 12}px`,
                      right: `-${ring * 12}px`,
                      top: `-${ring * 12}px`,
                      bottom: `-${ring * 12}px`
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Floating data points */}
            {[
              { text: "AI Editing", color: "text-red-400", position: "top-0 right-0" },
              { text: "False Memory", color: "text-orange-400", position: "bottom-0 left-0" },
              { text: "High Confidence", color: "text-green-400", position: "top-0 left-0" },
              { text: "Memory Distortion", color: "text-purple-400", position: "bottom-0 right-0" }
            ].map((item, index) => (
              <motion.div
                key={index}
                className={`absolute ${item.position} bg-slate-800/90 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2 rounded-lg border border-gray-600/50`}
                animate={{
                  y: [0, -10, 0],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{
                  duration: 2 + index * 0.5,
                  repeat: Infinity,
                  delay: index * 0.3
                }}
              >
                <span className={`text-xs md:text-sm font-medium ${item.color}`}>
                  {item.text}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Exposure to the most complex AI-modified content (AI-generated AI-edited image videos) led to a
            <span className="text-red-400 font-bold"> 2.05× increase</span> in false memory reports,
            and a <span className="text-green-400 font-bold"> 1.19× increase</span> in confidence
            for these false memories.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default CoreFindings
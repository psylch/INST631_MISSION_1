import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const HeroSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center relative px-6 py-12"
    >
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, z: -100 }}
          animate={isVisible ? { opacity: 1, z: 0 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-none tracking-wide">
            <motion.span
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="block bg-gradient-to-r from-green-400 via-emerald-400 to-emerald-500 bg-clip-text text-transparent mb-2"
            >
              SYNTHETIC
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="block bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent mb-2"
            >
              HUMAN
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="block bg-gradient-to-r from-red-400 via-rose-400 to-rose-500 bg-clip-text text-transparent"
            >
              MEMORIES
            </motion.span>
          </h1>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-xl md:text-2xl lg:text-3xl font-mono font-light text-gray-300 mb-12 tracking-wider"
          >
            The AI Memory Gap
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="max-w-5xl mx-auto"
        >
          <p className="text-lg md:text-xl lg:text-2xl text-gray-300 leading-relaxed mb-12 px-4">
            The boundary between real memories and AI-generated false memories is disappearing.
            <br />
            <span className="text-green-400 font-medium">
              Discover groundbreaking research on how AI reshapes human memory.
            </span>
          </p>

          {/* Author list */}
          <div className="mb-4 px-4">
            <p className="text-sm md:text-base text-gray-400 leading-relaxed">
              <a href="https://www.media.mit.edu/people/patpat/overview/" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 transition-colors">
                Pat Pataranutaporn
              </a>
              {" • "}
              <a href="https://www.media.mit.edu/people/pub/projects/" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 transition-colors">
                Chayapatr Archiwaranguprok
              </a>
              {" • "}
              <a href="https://www.media.mit.edu/people/swtchan/overview/" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 transition-colors">
                Samantha W. T. Chan
              </a>
              {" • "}
              <a href="https://www.law.uci.edu/faculty/full-time/loftus/" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 transition-colors">
                Elizabeth Loftus
              </a>
              {" • "}
              <a href="https://www.media.mit.edu/people/pattie/overview/" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 transition-colors">
                Pattie Maes
              </a>
            </p>
          </div>

          {/* MIT Media Lab */}
          <div className="mb-4 px-4">
            <p className="text-base md:text-lg text-gray-300 font-medium">
              MIT Media Lab
            </p>
          </div>

          {/* Redesign credit */}
          <div className="mb-16 px-4">
            <p className="text-sm text-gray-500">
              Redesign by Chihao Li
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="flex justify-center"
        >
          <div className="animate-bounce">
            <svg 
              className="w-12 h-12 text-green-400" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M19 14l-7 7m0 0l-7-7m7 7V3" 
              />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => {
          const initialX = Math.random() * 100;
          const initialY = Math.random() * 100;
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-green-400 rounded-full"
              animate={{
                y: [-20, window.innerHeight + 20],
                x: [initialX + '%', (initialX + (Math.random() - 0.5) * 20) + '%'],
                opacity: [0, 0.6, 0.6, 0]
              }}
              transition={{
                duration: Math.random() * 8 + 12,
                repeat: Infinity,
                delay: Math.random() * 10,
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

export default HeroSection
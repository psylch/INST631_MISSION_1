import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface RoleData {
  id: string
  title: string
  avatar: string
  summary: string
  keyData: string
  chartData?: {
    type: 'line' | 'bar' | 'comparison'
    values: number[]
    labels: string[]
    highlight?: string
  }
}

const roleData: RoleData[] = [
  {
    id: 'young-adult',
    title: 'Young Adults',
    avatar: '👤',
    summary: 'Young participants showed statistically significantly higher susceptibility to AI-induced false memories. This may be related to higher exposure to AI-filtered media.',
    keyData: 'Daily life content editing consistently showed high false memory formation rates.',
    chartData: {
      type: 'line',
      values: [85, 78, 72, 65, 58],
      labels: ['18-25', '26-35', '36-45', '46-55', '56+'],
      highlight: 'Age shows negative correlation with susceptibility'
    }
  },
  {
    id: 'eyewitness',
    title: 'Eyewitness',
    avatar: '👁️',
    summary: 'The combination of false memories with high confidence is particularly dangerous in legal settings. AI editing targeting people led to the highest absolute number of reported false memories.',
    keyData: 'Editing of person-related elements consistently caused greater memory distortion than editing of objects or environments.',
    chartData: {
      type: 'bar',
      values: [75, 58, 45],
      labels: ['People', 'Objects', 'Environment'],
      highlight: 'People editing has greatest impact'
    }
  },
  {
    id: 'political-observer',
    title: 'Political Observer',
    avatar: '🏛️',
    summary: 'Subtle AI editing can reshape public perception of past events. The most dramatic relative distortion increases were observed in environmental editing (up to 2.6x vs control) and news/archival content.',
    keyData: 'News and documentary content are highly susceptible to AI manipulation under all conditions.',
    chartData: {
      type: 'comparison',
      values: [260, 180, 120],
      labels: ['Environment Edit', 'People Edit', 'Object Edit'],
      highlight: 'Environment editing effect up to 2.6×'
    }
  },
  {
    id: 'cognitive-skeptic',
    title: 'Cognitive Skeptic',
    avatar: '🧠',
    summary: 'Self-reported memory efficacy, forgetfulness frequency, and media skepticism showed no significant moderating effects on false memory formation. Anyone can become a victim.',
    keyData: 'Skepticism and familiarity with AI filters cannot prevent deep cognitive integration of false details.',
    chartData: {
      type: 'line',
      values: [0.15, 0.23, 0.18, 0.31],
      labels: ['Memory Efficacy', 'Forgetfulness', 'Media Skepticism', 'AI Familiarity'],
      highlight: 'All P-values non-significant (>0.05)'
    }
  }
]

const RoleAnalysis: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string | null>(null)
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

  const selectedRoleData = roleData.find(role => role.id === selectedRole)

  const renderChart = (data: RoleData['chartData']) => {
    if (!data) return null

    const maxValue = Math.max(...data.values)

    return (
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-600/30">
        <h4 className="text-lg font-semibold mb-4 text-green-400">{data.highlight}</h4>
        
        {data.type === 'bar' && (
          <div className="space-y-4">
            {data.values.map((value, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-16 text-sm text-gray-300">{data.labels[index]}</div>
                <div className="flex-1 bg-gray-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-400 to-emerald-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(value / maxValue) * 100}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                  />
                </div>
                <div className="w-12 text-sm text-gray-300 text-right">{value}%</div>
              </div>
            ))}
          </div>
        )}

        {data.type === 'line' && (
          <div className="relative h-40">
            <svg className="w-full h-full" viewBox="0 0 400 160">
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#34d399', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#10b981', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              
              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map(i => (
                <line
                  key={i}
                  x1="40"
                  y1={20 + i * 30}
                  x2="360"
                  y2={20 + i * 30}
                  stroke="#374151"
                  strokeWidth="1"
                  opacity="0.3"
                />
              ))}

              {/* Data line */}
              <motion.polyline
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="3"
                points={data.values.map((value, index) => 
                  `${40 + (index * 80)},${140 - (value / maxValue) * 100}`
                ).join(' ')}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />

              {/* Data points */}
              {data.values.map((value, index) => (
                <motion.circle
                  key={index}
                  cx={40 + (index * 80)}
                  cy={140 - (value / maxValue) * 100}
                  r="4"
                  fill="#10b981"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                />
              ))}

              {/* Labels */}
              {data.labels.map((label, index) => (
                <text
                  key={index}
                  x={40 + (index * 80)}
                  y={155}
                  textAnchor="middle"
                  fill="#9ca3af"
                  fontSize="10"
                >
                  {label}
                </text>
              ))}
            </svg>
          </div>
        )}

        {data.type === 'comparison' && (
          <div className="grid grid-cols-3 gap-4">
            {data.values.map((value, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="relative mb-2">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center">
                    <span className="text-white font-bold">
                      {(value / 100).toFixed(1)}×
                    </span>
                  </div>
                  {index === 0 && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-xs">⚡</span>
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-400">{data.labels[index]}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    )
  }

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
              Role Impact Analysis
            </span>
          </h2>
          <p className="text-xl font-mono font-medium text-gray-300 max-w-4xl mx-auto tracking-wider">
            AI's memory alterations affect different groups differently. Select a role to view specific data.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left side - Role selection */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-8"
            >
              <h3 className="text-2xl font-serif font-semibold mb-6 text-center tracking-wide">Select a Role Profile</h3>
              <div className="grid grid-cols-2 gap-4">
                {roleData.map((role, index) => (
                  <motion.button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                      selectedRole === role.id
                        ? 'border-green-500 bg-green-500/20 shadow-lg shadow-green-500/25'
                        : 'border-gray-600 bg-slate-800/50 hover:border-green-400 hover:bg-green-400/10'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="text-4xl mb-3">{role.avatar}</div>
                    <div className="text-lg font-medium text-white">{role.title}</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right side - Role details */}
          <div>
            <AnimatePresence mode="wait">
              {selectedRoleData ? (
                <motion.div
                  key={selectedRoleData.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-600/30">
                    <div className="flex items-center mb-6">
                      <div className="text-5xl mr-4">{selectedRoleData.avatar}</div>
                      <h3 className="text-3xl font-bold text-green-400">
                        {selectedRoleData.title}
                      </h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-semibold mb-2 text-white">Overview</h4>
                        <p className="text-gray-300 leading-relaxed">
                          {selectedRoleData.summary}
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold mb-2 text-white">Key Data</h4>
                        <p className="text-gray-300 leading-relaxed">
                          {selectedRoleData.keyData}
                        </p>
                      </div>
                    </div>
                  </div>

                  {selectedRoleData.chartData && renderChart(selectedRoleData.chartData)}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-center h-96"
                >
                  <div className="text-center">
                    <div className="text-6xl mb-4">👆</div>
                    <p className="text-xl text-gray-400">
                      Select a role profile above to view detailed analysis
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RoleAnalysis
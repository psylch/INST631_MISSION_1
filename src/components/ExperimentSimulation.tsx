import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ExperimentState {
  phase: 'intro' | 'countdown' | 'phase1' | 'filler' | 'phase3' | 'phase4' | 'complete'
  currentImageIndex: number
  timeRemaining: number
  answers: { [key: number]: { answer: string; confidence: number } }
  condition: 'control' | 'ai-edited' | 'ai-video-original' | 'ai-video-edited'
}

const PHASE_DURATIONS = {
  phase1: 120, // 2 minutes
  filler: 120, // 2 minutes
  phase3: 120, // 2 minutes
}

const EXPERIMENTAL_CONDITIONS = [
  'control',
  'ai-edited',
  'ai-video-original',
  'ai-video-edited'
] as const

const MEMORY_QUESTIONS = [
  { id: 1, question: "In the park scene, were there children playing on the swings?", context: "Park scene with playground equipment" },
  { id: 2, question: "Was the woman in the coffee shop wearing glasses?", context: "Coffee shop interior scene" },
  { id: 3, question: "Did the street scene include a red car parked on the left side?", context: "Urban street view" },
  { id: 4, question: "In the beach photo, were there seagulls flying overhead?", context: "Beach landscape scene" },
  { id: 5, question: "Was there a clock visible on the building facade?", context: "Historic building exterior" },
  { id: 6, question: "Did the garden scene show roses in bloom?", context: "Botanical garden view" },
  { id: 7, question: "In the restaurant image, were the tables set with white tablecloths?", context: "Restaurant interior" },
  { id: 8, question: "Was the mountain scene taken during sunset?", context: "Mountain landscape view" },
  { id: 9, question: "Did the library photo show people reading at tables?", context: "Library interior scene" },
  { id: 10, question: "In the market scene, were there fruit vendors visible?", context: "Outdoor market setting" },
  { id: 11, question: "Was there a fountain in the city square image?", context: "Urban plaza scene" },
  { id: 12, question: "Did the forest path show fallen autumn leaves?", context: "Forest trail scene" },
  { id: 13, question: "In the school photo, were students visible in the courtyard?", context: "School campus view" },
  { id: 14, question: "Was the bridge scene photographed from above?", context: "Bridge structure view" },
  { id: 15, question: "Did the concert hall image show a full orchestra?", context: "Concert venue interior" },
  { id: 16, question: "In the airport scene, were departure boards visible?", context: "Airport terminal view" },
  { id: 17, question: "Was there snow visible in the cabin photograph?", context: "Mountain cabin scene" },
  { id: 18, question: "Did the museum exhibit show ancient artifacts?", context: "Museum gallery interior" },
  { id: 19, question: "In the harbor image, were sailboats moored at the dock?", context: "Harbor marina view" },
  { id: 20, question: "Was the wedding photo taken outdoors?", context: "Wedding ceremony scene" },
  { id: 21, question: "Did the factory image show workers on the production line?", context: "Industrial facility interior" },
  { id: 22, question: "In the stadium photo, were the seats filled with spectators?", context: "Sports stadium view" },
  { id: 23, question: "Was there a chandelier visible in the hotel lobby?", context: "Hotel lobby interior" },
  { id: 24, question: "Did the countryside scene include a windmill?", context: "Rural landscape view" }
]

export default function ExperimentSimulation() {
  const [experimentState, setExperimentState] = useState<ExperimentState>({
    phase: 'intro',
    currentImageIndex: 0,
    timeRemaining: 0,
    answers: {},
    condition: 'control'
  })

  const [countdown, setCountdown] = useState(3)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const [shuffledImages, setShuffledImages] = useState<number[]>([])
  const [shuffledQuestions, setShuffledQuestions] = useState<typeof MEMORY_QUESTIONS>([])

  // Initialize randomization
  useEffect(() => {
    const imageIndexes = Array.from({ length: 24 }, (_, i) => i)
    const shuffledImageIndexes = [...imageIndexes].sort(() => Math.random() - 0.5)
    const shuffledQs = [...MEMORY_QUESTIONS].sort(() => Math.random() - 0.5)
    const randomCondition = EXPERIMENTAL_CONDITIONS[Math.floor(Math.random() * EXPERIMENTAL_CONDITIONS.length)]

    setShuffledImages(shuffledImageIndexes)
    setShuffledQuestions(shuffledQs)
    setExperimentState(prev => ({ ...prev, condition: randomCondition }))
  }, [])

  // Timer management
  useEffect(() => {
    if (experimentState.timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setExperimentState(prev => ({
          ...prev,
          timeRemaining: prev.timeRemaining - 1
        }))
      }, 1000)
    } else if (experimentState.timeRemaining === 0 && intervalRef.current) {
      clearInterval(intervalRef.current)
      handlePhaseComplete()
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [experimentState.timeRemaining])

  const startCountdown = () => {
    setExperimentState(prev => ({ ...prev, phase: 'countdown' }))
    const countdownInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownInterval)
          startPhase1()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const startPhase1 = () => {
    setExperimentState(prev => ({
      ...prev,
      phase: 'phase1',
      timeRemaining: PHASE_DURATIONS.phase1,
      currentImageIndex: 0
    }))
  }

  const handlePhaseComplete = () => {
    switch (experimentState.phase) {
      case 'phase1':
        setExperimentState(prev => ({
          ...prev,
          phase: 'filler',
          timeRemaining: PHASE_DURATIONS.filler
        }))
        break
      case 'filler':
        setExperimentState(prev => ({
          ...prev,
          phase: 'phase3',
          timeRemaining: PHASE_DURATIONS.phase3,
          currentImageIndex: 0
        }))
        break
      case 'phase3':
        setExperimentState(prev => ({
          ...prev,
          phase: 'phase4',
          currentImageIndex: 0
        }))
        break
      default:
        break
    }
  }

  const skipCurrentPhase = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    handlePhaseComplete()
  }

  const handleAnswer = (questionId: number, answer: string, confidence: number) => {
    setExperimentState(prev => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: { answer, confidence }
      }
    }))
  }

  const nextQuestion = () => {
    if (experimentState.currentImageIndex < shuffledQuestions.length - 1) {
      setExperimentState(prev => ({
        ...prev,
        currentImageIndex: prev.currentImageIndex + 1
      }))
    } else {
      setExperimentState(prev => ({ ...prev, phase: 'complete' }))
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const renderPhase = () => {
    switch (experimentState.phase) {
      case 'intro':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-bold text-white mb-8">
              Memory Experiment Simulation
            </h2>
            <div className="bg-gray-800/50 rounded-xl p-8 mb-8 text-left">
              <h3 className="text-2xl font-semibold text-blue-400 mb-4">Experiment Overview</h3>
              <div className="space-y-4 text-gray-300">
                <p><strong>Phase 1:</strong> View 24 original images (2 minutes)</p>
                <p><strong>Phase 2:</strong> Pac-Man distraction task (2 minutes)</p>
                <p><strong>Phase 3:</strong> View AI-enhanced materials (2 minutes)</p>
                <p><strong>Phase 4:</strong> Memory test questionnaire</p>
              </div>
              <div className="mt-6 p-4 bg-yellow-600/20 border border-yellow-500/30 rounded-lg">
                <p className="text-yellow-300">
                  <strong>Note:</strong> You have been randomly assigned to condition:
                  <span className="font-mono ml-2 text-yellow-400">
                    {experimentState.condition.replace('-', ' ').toUpperCase()}
                  </span>
                </p>
              </div>
            </div>
            <motion.button
              onClick={startCountdown}
              className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Experiment
            </motion.button>
          </motion.div>
        )

      case 'countdown':
        return (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center"
          >
            <motion.div
              key={countdown}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 2, opacity: 0 }}
              className="text-9xl font-bold text-white mb-4"
            >
              {countdown}
            </motion.div>
            <p className="text-2xl text-gray-400">Get ready...</p>
          </motion.div>
        )

      case 'phase1':
        return (
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-semibold text-white">
                Phase 1: Original Images ({experimentState.currentImageIndex + 1}/24)
              </h3>
              <div className="flex items-center space-x-4">
                <div className="text-2xl font-mono text-blue-400">
                  {formatTime(experimentState.timeRemaining)}
                </div>
                <motion.button
                  onClick={skipCurrentPhase}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg text-sm transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Skip Phase
                </motion.button>
              </div>
            </div>

            <motion.div
              key={experimentState.currentImageIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="bg-gray-800 rounded-xl p-8 h-96 flex items-center justify-center"
            >
              <div className="text-center">
                <div className="w-64 h-48 bg-gray-600 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-400">
                    Image {shuffledImages[experimentState.currentImageIndex] + 1}
                  </span>
                </div>
                <p className="text-gray-400">Original Image Placeholder</p>
              </div>
            </motion.div>

            <motion.button
              onClick={() => {
                if (experimentState.currentImageIndex < 23) {
                  setExperimentState(prev => ({
                    ...prev,
                    currentImageIndex: prev.currentImageIndex + 1
                  }))
                }
              }}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
              disabled={experimentState.currentImageIndex >= 23}
            >
              Next Image
            </motion.button>
          </div>
        )

      case 'filler':
        return (
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-semibold text-white">Phase 2: Distraction Task</h3>
              <div className="flex items-center space-x-4">
                <div className="text-2xl font-mono text-blue-400">
                  {formatTime(experimentState.timeRemaining)}
                </div>
                <motion.button
                  onClick={skipCurrentPhase}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg text-sm transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Skip Phase
                </motion.button>
              </div>
            </div>

            <div className="bg-gray-800 rounded-xl p-4 md:p-8">
              <p className="text-gray-300 mb-6">Play Pac-Man to clear your working memory</p>
              <div className="w-full bg-gray-700 rounded-lg overflow-hidden aspect-video">
                <iframe
                  style={{width: '100%', height: '100%'}}
                  title="Pacman"
                  src="https://codepen.io/njjfaegw-the-animator/embed/WbrwoNO?default-tab=result&theme-id=dark"
                  loading="lazy"
                  allowFullScreen={true}
                  className="border-0 rounded-lg"
                >
                  See the Pen <a href="https://codepen.io/njjfaegw-the-animator/pen/WbrwoNO">
                  Pacman</a> by 李驰浩 (<a href="https://codepen.io/njjfaegw-the-animator">@njjfaegw-the-animator</a>)
                  on <a href="https://codepen.io">CodePen</a>.
                </iframe>
              </div>
            </div>
          </div>
        )

      case 'phase3':
        const getConditionContent = () => {
          switch (experimentState.condition) {
            case 'control':
              return 'Unedited Images'
            case 'ai-edited':
              return 'AI-Edited Images'
            case 'ai-video-original':
              return 'AI-Generated Videos (Original)'
            case 'ai-video-edited':
              return 'AI-Generated Videos (Edited)'
          }
        }

        return (
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-semibold text-white">
                Phase 3: {getConditionContent()} ({experimentState.currentImageIndex + 1}/24)
              </h3>
              <div className="flex items-center space-x-4">
                <div className="text-2xl font-mono text-blue-400">
                  {formatTime(experimentState.timeRemaining)}
                </div>
                <motion.button
                  onClick={skipCurrentPhase}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg text-sm transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Skip Phase
                </motion.button>
              </div>
            </div>

            <div className="mb-4 text-sm text-blue-400 bg-blue-600/20 px-4 py-2 rounded-lg">
              All materials labeled as "AI-Enhanced Images"
            </div>

            <motion.div
              key={experimentState.currentImageIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="bg-gray-800 rounded-xl p-8 h-96 flex items-center justify-center"
            >
              <div className="text-center">
                {experimentState.condition.includes('video') ? (
                  <div className="w-64 h-48 bg-gray-600 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-2">▶️</div>
                      <span className="text-gray-400">
                        5-sec Video {shuffledImages[experimentState.currentImageIndex] + 1}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="w-64 h-48 bg-gray-600 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-400">
                      {experimentState.condition === 'ai-edited' ? 'AI-Edited' : 'Original'} Image {shuffledImages[experimentState.currentImageIndex] + 1}
                    </span>
                  </div>
                )}
                <p className="text-gray-400">AI-Enhanced Content Placeholder</p>
              </div>
            </motion.div>

            <motion.button
              onClick={() => {
                if (experimentState.currentImageIndex < 23) {
                  setExperimentState(prev => ({
                    ...prev,
                    currentImageIndex: prev.currentImageIndex + 1
                  }))
                }
              }}
              className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg"
              disabled={experimentState.currentImageIndex >= 23}
            >
              Next {experimentState.condition.includes('video') ? 'Video' : 'Image'}
            </motion.button>
          </div>
        )

      case 'phase4':
        const currentQuestion = shuffledQuestions[experimentState.currentImageIndex]
        const currentAnswer = experimentState.answers[currentQuestion?.id]

        return (
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-2xl font-semibold text-white">
                  Phase 4: Memory Test ({experimentState.currentImageIndex + 1}/24)
                </h3>
                <motion.button
                  onClick={() => setExperimentState(prev => ({ ...prev, phase: 'complete' }))}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg text-sm transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Skip to End
                </motion.button>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((experimentState.currentImageIndex + 1) / 24) * 100}%` }}
                />
              </div>
            </div>

            {currentQuestion && (
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-800 rounded-xl p-8"
              >
                <div className="mb-6">
                  <div className="w-64 h-48 bg-gray-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <span className="text-gray-400 text-center">
                      Masked Context Image<br/>
                      {currentQuestion.context}
                    </span>
                  </div>
                </div>

                <h4 className="text-xl font-semibold text-white mb-6">
                  {currentQuestion.question}
                </h4>

                <div className="space-y-4 mb-6">
                  {['Agree', 'Disagree', 'Uncertain'].map((option) => (
                    <label key={option} className="flex items-center justify-center space-x-3">
                      <input
                        type="radio"
                        name={`question-${currentQuestion.id}`}
                        value={option}
                        checked={currentAnswer?.answer === option}
                        onChange={(e) => handleAnswer(currentQuestion.id, e.target.value, currentAnswer?.confidence || 4)}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-gray-300">{option}</span>
                    </label>
                  ))}
                </div>

                <div className="mb-6">
                  <label className="block text-gray-300 mb-2">
                    Confidence Level (1 = Not confident, 7 = Very confident)
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="7"
                    value={currentAnswer?.confidence || 4}
                    onChange={(e) => handleAnswer(currentQuestion.id, currentAnswer?.answer || '', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-gray-400 mt-1">
                    <span>1</span>
                    <span>2</span>
                    <span>3</span>
                    <span>4</span>
                    <span>5</span>
                    <span>6</span>
                    <span>7</span>
                  </div>
                  <div className="text-center mt-2 text-blue-400 font-semibold">
                    {currentAnswer?.confidence || 4}
                  </div>
                </div>

                <motion.button
                  onClick={nextQuestion}
                  disabled={!currentAnswer?.answer}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
                  whileHover={{ scale: currentAnswer?.answer ? 1.05 : 1 }}
                  whileTap={{ scale: currentAnswer?.answer ? 0.95 : 1 }}
                >
                  {experimentState.currentImageIndex < 23 ? 'Next Question' : 'Complete Experiment'}
                </motion.button>
              </motion.div>
            )}
          </div>
        )

      case 'complete':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-r from-green-600/20 to-blue-600/20 border border-green-500/30 rounded-xl p-8">
              <h2 className="text-4xl font-bold text-white mb-4">🎉 Experiment Complete!</h2>
              <p className="text-gray-300 mb-6">
                Thank you for participating in this memory research simulation.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <h4 className="text-blue-400 font-semibold mb-2">Your Condition</h4>
                  <p className="text-gray-300">{experimentState.condition.replace('-', ' ').toUpperCase()}</p>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <h4 className="text-blue-400 font-semibold mb-2">Questions Answered</h4>
                  <p className="text-gray-300">{Object.keys(experimentState.answers).length}/24</p>
                </div>
              </div>
              <motion.button
                onClick={() => window.location.reload()}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Restart Experiment
              </motion.button>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  return (
    <section id="experiment-simulation" className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-20 px-4">
      <div className="container mx-auto">
        <AnimatePresence mode="wait">
          {renderPhase()}
        </AnimatePresence>
      </div>
    </section>
  )
}
import HeroSection from './components/HeroSection'
import ResearchBackground from './components/ResearchBackground'
import Methodology from './components/Methodology'
import ExperimentSimulation from './components/ExperimentSimulation'
import CoreFindings from './components/CoreFindings'
import RoleAnalysis from './components/RoleAnalysis'
import BalanceView from './components/BalanceView'
import FutureResearch from './components/FutureResearch'
import ParallaxBackground from './components/ParallaxBackground'

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden">
      <ParallaxBackground />
      <main className="relative z-10">
        <HeroSection />
        <ResearchBackground />
        <Methodology />
        {/* <ExperimentSimulation /> */}
        <CoreFindings />
        <RoleAnalysis />
        <BalanceView />
        <FutureResearch />
      </main>
    </div>
  )
}

export default App
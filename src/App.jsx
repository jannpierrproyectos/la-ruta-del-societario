import Landing from './components/Landing.jsx'
import StudyView from './components/StudyView.jsx'
import { useProgress } from './lib/progress.js'
import { useRoute } from './lib/route.js'

function App() {
  const route = useRoute()
  const progress = useProgress()

  if (route.view === 'ruta') {
    return <StudyView key={route.stationId} stationId={route.stationId} progress={progress} />
  }
  return <Landing />
}

export default App

import { createRoot } from 'react-dom/client'
import { App } from './App'
import { startPlot } from './plot'
import './styles.css'

const root = createRoot(document.getElementById('root')!)

// Start once per page, independent of how often the UI renders.
void startPlot((session) => root.render(<App session={session} />))

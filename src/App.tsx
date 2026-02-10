import { useState } from 'react'
import LandingScreen from './components/LandingScreen'
import ChatScreen from './components/ChatScreen'
import { preloadSounds } from './hooks/useSound'
import './App.css'

function App() {
  const [started, setStarted] = useState(false)

  const handleStart = () => {
    preloadSounds()
    setStarted(true)
  }

  return (
    <div className="h-full w-full">
      {started ? <ChatScreen /> : <LandingScreen onStart={handleStart} />}
    </div>
  )
}

export default App

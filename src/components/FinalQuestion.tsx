import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { playSound } from '../hooks/useSound'

export default function FinalQuestion() {
  const [answered, setAnswered] = useState(false)
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })
  const [noMoveCount, setNoMoveCount] = useState(0)

  const moveNoButton = useCallback(() => {
    const maxX = window.innerWidth < 500 ? 90 : 160
    const maxY = window.innerWidth < 500 ? 50 : 80
    const x = (Math.random() - 0.5) * maxX * 2
    const y = (Math.random() - 0.5) * maxY * 2
    setNoPosition({ x, y })
    setNoMoveCount((c) => c + 1)
    playSound('boing.mp3', 0.35)
  }, [])

  const handleYes = () => {
    setAnswered(true)
    playSound('success-chime.mp3', 0.4)

    const duration = 3000
    const end = Date.now() + duration
    const colors = ['#f4c2c2', '#e8a0bf', '#ffb6c1', '#ff69b4', '#dda0dd', '#ffc0cb', '#ffd700']

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.6 },
        colors,
      })
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.6 },
        colors,
      })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
      colors,
    })
  }

  const noTexts = [
    'No 😳',
    '¿Segura? 🥺',
    'Piénsalo bien 😢',
    'No me hagas esto 💔',
    'Dale, di que sí 🥹',
  ]

  if (answered) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center px-6 py-12 text-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <motion.div
          className="text-7xl mb-6"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 1 }}
        >
          💖
        </motion.div>
        <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-snug" style={{ color: '#ffd6e0' }}>
          Sabía que ibas a decir que sí 😭💖
        </h2>
        <p className="text-xl mb-5" style={{ color: '#ff8fa3' }}>
          Feliz San Valentín mi amor 🌹
        </p>
        <p className="text-lg" style={{ color: '#f0a0b5' }}>
          Te amo, Daniela 💕
        </p>
        <motion.div
          className="mt-8 flex gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-5xl">🥰</span>
          <span className="text-5xl">💘</span>
          <span className="text-5xl">🌹</span>
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div
      className="flex flex-col items-center px-6 py-10"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h2
        className="text-xl md:text-2xl font-bold text-center mb-10 leading-snug"
        style={{ color: '#ffd6e0' }}
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        ¿Quieres ser mi San Valentín? 💘
      </motion.h2>

      <div className="flex gap-5 items-center relative" style={{ minHeight: 160 }}>
        {/* Sí button - pastel pink, large */}
        <motion.button
          className="text-white font-bold text-2xl min-w-[160px] py-5 px-14 rounded-2xl shadow-xl cursor-pointer active:scale-95"
          style={{ background: 'linear-gradient(135deg, #e91e63, #c2185b)' }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleYes}
        >
          Sí 💖
        </motion.button>

        {/* No button - escapist */}
        <AnimatePresence>
          <motion.button
            className="font-bold text-2xl min-w-[160px] py-5 px-14 rounded-2xl shadow-xl cursor-pointer select-none"
            style={{ background: 'linear-gradient(135deg, #3d1225, #351020)', color: '#ffd6e0', border: '2px solid #6b1a3a' }}
            animate={{ x: noPosition.x, y: noPosition.y }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onMouseEnter={moveNoButton}
            onTouchStart={(e) => {
              e.preventDefault()
              moveNoButton()
            }}
            whileHover={{ scale: 1.05 }}
          >
            {noTexts[Math.min(noMoveCount, noTexts.length - 1)]}
          </motion.button>
        </AnimatePresence>
      </div>

      {noMoveCount > 2 && (
        <motion.p
          className="text-sm mt-8 font-medium"
          style={{ color: '#f0a0b5' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Creo que ya sabes cuál es la respuesta correcta 😏
        </motion.p>
      )}
    </motion.div>
  )
}

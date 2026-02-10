import { motion } from 'framer-motion'

interface Props {
  onStart: () => void
}

export default function LandingScreen({ onStart }: Props) {
  return (
    <div
      className="h-full flex flex-col items-center justify-center px-8 text-center"
      style={{ background: 'linear-gradient(175deg, #2a0a14 0%, #1f0610 50%, #250d18 100%)' }}
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['💖', '💕', '💗', '🌹', '💘', '✨'].map((emoji, i) => (
          <motion.span
            key={i}
            className="absolute text-3xl opacity-20"
            style={{
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>

      {/* Top decorative bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: 'linear-gradient(90deg, #e91e63, #ff5252, #e91e63)' }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-sm"
      >
        <motion.div
          className="text-8xl mb-10"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          💌
        </motion.div>

        <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight" style={{ color: '#ffd6e0' }}>
          Tengo algo que decirte…
        </h1>

        <p className="text-2xl mb-12" style={{ color: '#f0a0b5' }}>
          Odiosa💖
        </p>

        <motion.button
          className="w-full text-white font-bold text-2xl px-14 py-6 rounded-2xl shadow-xl cursor-pointer active:scale-95 transition-colors"
          style={{ background: 'linear-gradient(135deg, #e91e63, #c2185b)' }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
        >
          Entrar 💌
        </motion.button>
      </motion.div>
    </div>
  )
}

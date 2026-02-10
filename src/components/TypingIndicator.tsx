import { motion } from 'framer-motion'

export default function TypingIndicator() {
  return (
    <div className="flex justify-start px-4 mb-9">
      <div
        className="wa-bubble-in ml-3 rounded-xl flex items-center gap-2"
        style={{ background: 'linear-gradient(135deg, #3d1225, #351020)', padding: '10px 24px' }}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-2.5 h-2.5 rounded-full inline-block"
            style={{ backgroundColor: '#e88a9e' }}
            animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 0.7,
              repeat: Infinity,
              delay: i * 0.18,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'

interface Props {
  text: string
  isFirst: boolean
}

export default function MessageBubble({ text }: Props) {
  return (
    <motion.div
      className="flex justify-start px-4 mb-9"
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div
        className="wa-bubble-in max-w-[82%] rounded-xl shadow-sm ml-3"
        style={{ background: 'linear-gradient(135deg, #3d1225, #351020)', padding: '5px 24px', marginLeft: '12px', marginBottom: '4px' }}
      >
        <p className="text-base leading-normal" style={{ color: '#ffd6e0' }}>
          {text}
        </p>
        <div className="flex justify-end mt-0.5">
          <span className="text-[11px]" style={{ color: '#e88a9e' }}>
            {new Date().getHours()}:{String(new Date().getMinutes()).padStart(2, '0')}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

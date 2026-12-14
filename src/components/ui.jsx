import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]
export const fade = (i = 0) => ({ initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease, delay: 0.1 + i * 0.1 } })

export const Arrow = () => (
  <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
)

export const Reveal = ({ children, delay = 0, y = 36, className }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.75, delay, ease }}>
    {children}
  </motion.div>
)

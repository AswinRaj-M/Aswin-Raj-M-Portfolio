import { motion, AnimatePresence } from 'framer-motion';

export default function TextReveal({ text, className = '' }) {
  return (
    <div className={`overflow-hidden inline-block ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={text}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="inline-block"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

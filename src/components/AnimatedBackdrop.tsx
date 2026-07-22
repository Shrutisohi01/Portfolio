import { motion } from 'framer-motion';

export function AnimatedBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-60" />
      <motion.div
        aria-hidden
        className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-pink-soft/25 blur-3xl"
        animate={{ y: [0, 24, 0], x: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute right-0 top-28 h-96 w-96 rounded-full bg-pink/18 blur-3xl"
        animate={{ y: [0, -18, 0], x: [0, -16, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-pink-strong/14 blur-3xl"
        animate={{ y: [0, -16, 0], x: [0, 12, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.16]" />
    </div>
  );
}

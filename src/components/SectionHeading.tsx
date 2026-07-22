import { motion } from 'framer-motion';

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'dark',
}: {
  eyebrow: string;
  title: string;
  description: string;
  tone?: 'dark' | 'light';
}) {
  const eyebrowClass = 'text-pink';
  const titleClass = tone === 'light' ? 'text-paper' : 'text-ink';
  const bodyClass = tone === 'light' ? 'text-paper/75' : 'text-ink-soft';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.55 }}
      className="mx-auto max-w-3xl text-center"
    >
      <p className={`font-script text-3xl leading-none sm:text-4xl ${eyebrowClass}`}>{eyebrow}</p>
      <h2 className={`mt-2 text-balance text-3xl font-normal tracking-tight sm:text-5xl ${titleClass}`}>
        <span className="font-display">{title}</span>
      </h2>
      <p className={`mt-4 text-base leading-7 sm:text-lg ${bodyClass}`}>{description}</p>
    </motion.div>
  );
}

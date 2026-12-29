import { motion } from 'framer-motion'

type Props = {
  text: string
  by?: 'word' | 'letter'
  delay?: number
  /** Put every word on its own line. */
  lines?: boolean
}

// Slides text up from behind an invisible edge, one word or letter at a time.
// Screen readers get the plain sentence; the animated copy is hidden from them.
export default function RevealText({ text, by = 'word', delay = 0, lines = false }: Props) {
  const step = by === 'letter' ? 0.035 : 0.02
  let index = 0
  return (
    <motion.span
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      className="inline"
    >
      <span className="sr-only select-none">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={w}>
            <span className={`-mb-[0.18em] overflow-hidden pb-[0.18em] align-bottom whitespace-nowrap ${lines ? 'block' : 'inline-block'}`}>
              {(by === 'letter' ? [...word] : [word]).map((part, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  variants={{ hidden: { y: '115%' }, shown: { y: 0 } }}
                  transition={{ duration: 0.65, delay: delay + index++ * step, ease: [0.2, 0.75, 0.2, 1] }}
                >
                  {part}
                </motion.span>
              ))}
            </span>
            {!lines && ' '}
          </span>
        ))}
      </span>
    </motion.span>
  )
}

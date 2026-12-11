import { motion } from 'framer-motion'

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
}) {
  const isCentered = align === 'center'
  const isDark = theme === 'dark'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'}
    >
      <div
        className={`mb-4 flex items-center gap-3 ${
          isCentered ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-px w-8 bg-[#E97869]" />
        <span
          className={`text-[11px] font-semibold tracking-[0.28em] uppercase ${
            isDark ? 'text-[#B5A5E8]' : 'text-[#292034]/72'
          }`}
        >
          {eyebrow}
        </span>
        {isCentered && <span className="h-px w-8 bg-[#9DAF91]" />}
      </div>

      <h2
        className={`font-editorial text-balance text-4xl leading-[1.06] font-normal tracking-tight sm:text-5xl lg:text-[3.5rem] ${
          isDark ? 'text-[#F6F0E7]' : 'text-[#292034]'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-5 text-pretty text-base leading-relaxed font-light sm:text-[17px] ${
            isDark ? 'text-[#F6F0E7]/76' : 'text-[#292034]/76'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

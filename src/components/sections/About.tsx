'use client'

import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'

const stats = [
  { key: 'years', value: 3 },
  { key: 'projects', value: 15 },
  { key: 'technologies', value: 20 },
]

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      className="text-4xl md:text-5xl font-bold gradient-text"
    >
      {isInView && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {value}+{suffix}
        </motion.span>
      )}
    </motion.span>
  )
}

export default function About() {
  const t = useTranslations('about')

  return (
    <section id="about" className="section bg-bg-secondary/50">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t('title')}
          </h2>
          <div className="w-20 h-1 bg-accent-primary mx-auto" />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Avatar / Image */}
          <AnimatedSection>
            <motion.div
              whileHover={{ rotateY: 10, rotateX: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="relative w-64 h-64 md:w-80 md:h-80 mx-auto"
              style={{ perspective: 1000 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-2xl transform rotate-6 opacity-50" />
              <div className="absolute inset-0 bg-bg-secondary rounded-2xl overflow-hidden border-2 border-accent-primary/30">
                <div className="w-full h-full flex items-center justify-center text-8xl">
                  R
                </div>
              </div>
            </motion.div>
          </AnimatedSection>

          {/* Description */}
          <AnimatedSection delay={0.2}>
            <p className="text-text-secondary text-lg leading-relaxed mb-8">
              {t('description')}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.key} className="text-center">
                  <Counter value={stat.value} />
                  <p className="text-text-secondary text-sm mt-2">
                    {t(`stats.${stat.key}`)}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

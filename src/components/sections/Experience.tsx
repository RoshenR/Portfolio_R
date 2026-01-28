'use client'

import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { experiences } from '@/data/experience'

function TimelineItem({
  experience,
  index,
  isLast,
}: {
  experience: (typeof experiences)[0]
  index: number
  isLast: boolean
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const isLeft = index % 2 === 0

  return (
    <div ref={ref} className="relative flex items-center justify-center">
      {/* Timeline line */}
      <motion.div
        initial={{ height: 0 }}
        animate={isInView ? { height: '100%' } : {}}
        transition={{ duration: 0.8, delay: index * 0.2 }}
        className={`absolute top-0 w-0.5 bg-gradient-to-b from-accent-primary to-accent-secondary ${
          isLast ? 'h-1/2' : 'h-full'
        }`}
      />

      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
        className="absolute w-4 h-4 bg-accent-primary rounded-full z-10 glow"
      />

      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.2 + 0.4 }}
        className={`w-full md:w-5/12 ${isLeft ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}
      >
        <div className="glass rounded-xl p-6 hover:border-accent-primary/50 transition-colors">
          {/* Date badge */}
          <div className="flex items-center gap-2 mb-3">
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                experience.type === 'work'
                  ? 'bg-accent-primary/20 text-accent-primary'
                  : 'bg-accent-secondary/20 text-accent-secondary'
              }`}
            >
              {experience.type === 'work' ? 'Travail' : 'Formation'}
            </span>
            <span className="text-text-secondary text-sm font-mono">
              {experience.startDate} - {experience.endDate}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold mb-1">{experience.title}</h3>

          {/* Company */}
          <p className="text-accent-primary font-medium mb-1">
            {experience.company}
          </p>

          {/* Location */}
          <p className="text-text-secondary text-sm mb-3 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {experience.location}
          </p>

          {/* Description */}
          <p className="text-text-secondary text-sm leading-relaxed">
            {experience.description}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default function Experience() {
  const t = useTranslations('experience')

  return (
    <section id="experience" className="section">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t('title')}
          </h2>
          <p className="text-text-secondary text-lg">
            {t('subtitle')}
          </p>
          <div className="w-20 h-1 bg-accent-primary mx-auto mt-4" />
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative space-y-8 md:space-y-12">
          {experiences.map((exp, index) => (
            <TimelineItem
              key={exp.id}
              experience={exp}
              index={index}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

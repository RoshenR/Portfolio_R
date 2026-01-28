'use client'

import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { skills } from '@/data/skills'
import { staggerContainer, staggerItem } from '@/lib/animations'

const categories = ['frontend', 'backend', 'tools', 'soft'] as const

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      variants={staggerItem}
      className="group"
    >
      <div className="flex justify-between mb-2">
        <span className="text-text-primary font-medium group-hover:text-accent-primary transition-colors">
          {name}
        </span>
        <span className="text-text-secondary text-sm">{level}%</span>
      </div>
      <div className="h-2 bg-bg-primary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full relative"
        >
          <motion.div
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const t = useTranslations('skills')

  return (
    <section id="skills" className="section">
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

        <div className="grid md:grid-cols-2 gap-12">
          {categories.map((category, catIndex) => {
            const categorySkills = skills.filter((s) => s.category === category)

            return (
              <AnimatedSection key={category} delay={catIndex * 0.1}>
                <div className="glass rounded-xl p-6">
                  <h3 className="text-xl font-bold text-accent-primary mb-6">
                    {t(`categories.${category}`)}
                  </h3>
                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="space-y-4"
                  >
                    {categorySkills.map((skill, index) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={index * 0.1}
                      />
                    ))}
                  </motion.div>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}

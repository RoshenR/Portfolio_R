'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import BentoCard from '@/components/ui/BentoCard'
import { projects } from '@/data/projects'
import { staggerContainer, staggerItem } from '@/lib/animations'

export default function Projects() {
  const t = useTranslations('projects')

  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="section bg-bg-secondary/50">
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

        {/* Bento Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[180px]"
        >
          {/* Featured projects - larger cards */}
          {featuredProjects.slice(0, 2).map((project, index) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              className={`${index === 0 ? 'md:col-span-2 md:row-span-2' : 'md:col-span-2 md:row-span-2'}`}
            >
              <BentoCard project={project} featured />
            </motion.div>
          ))}

          {/* Other projects - smaller cards */}
          {otherProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              className="md:col-span-1 md:row-span-1"
            >
              <BentoCard project={project} />
            </motion.div>
          ))}

          {/* Third featured project if exists */}
          {featuredProjects[2] && (
            <motion.div
              variants={staggerItem}
              className="md:col-span-2 md:row-span-1"
            >
              <BentoCard project={featuredProjects[2]} />
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

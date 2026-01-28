'use client'

import { useState, FormEvent } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'

// EmailJS configuration - Replace with your own values
const EMAILJS_SERVICE_ID = 'service_onyf5l4'
const EMAILJS_TEMPLATE_ID = 'template_51b34kc'
const EMAILJS_PUBLIC_KEY = 'QJcalT738lGeQ78LT'

export default function Contact() {
  const t = useTranslations('contact')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }

    setTimeout(() => setStatus('idle'), 5000)
  }

  return (
    <section id="contact" className="section bg-bg-secondary/50">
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

        <div className="max-w-2xl mx-auto">
          <AnimatedSection>
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8">
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-accent-primary/20">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-text-secondary font-mono text-sm">
                  ricardorosmaninhohenriques@gmail.com
                </span>
              </div>

              {/* Form fields */}
              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-text-secondary text-sm mb-2 font-mono">
                    <span className="text-accent-primary">$</span> {t('form.name')}
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full bg-bg-primary border border-accent-primary/30 rounded-lg px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary transition-all"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-text-secondary text-sm mb-2 font-mono">
                    <span className="text-accent-primary">$</span> {t('form.email')}
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full bg-bg-primary border border-accent-primary/30 rounded-lg px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-text-secondary text-sm mb-2 font-mono">
                    <span className="text-accent-primary">$</span> {t('form.message')}
                  </label>
                  <motion.textarea
                    whileFocus={{ scale: 1.01 }}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full bg-bg-primary border border-accent-primary/30 rounded-lg px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary transition-all resize-none"
                    placeholder="Votre message..."
                  />
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? t('form.sending') : t('form.send')}
                </Button>

                {/* Status messages */}
                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-green-400 text-center font-mono"
                  >
                    {t('form.success')}
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-center font-mono"
                  >
                    {t('form.error')}
                  </motion.p>
                )}
              </div>
            </form>
          </AnimatedSection>

          {/* Social links */}
          <AnimatedSection delay={0.2} className="mt-8 text-center">
            <p className="text-text-secondary mb-4">Ou retrouvez-moi sur</p>
            <div className="flex justify-center gap-6">
              <motion.a
                href="https://github.com/RoshenR"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="text-text-secondary hover:text-accent-primary transition-colors"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/ricardo-rosmaninho-aab8672b8/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="text-text-secondary hover:text-accent-primary transition-colors"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </motion.a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

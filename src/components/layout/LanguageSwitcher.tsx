'use client'

import { useLocale } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/routing'
import { motion } from 'framer-motion'

export default function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const toggleLocale = () => {
    const newLocale = locale === 'fr' ? 'en' : 'fr'
    router.replace(pathname, { locale: newLocale })
  }

  return (
    <button
      onClick={toggleLocale}
      className="relative flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-primary/30 hover:border-accent-primary transition-colors"
    >
      <motion.div
        className="absolute inset-0 rounded-full bg-accent-primary/10"
        initial={false}
        animate={{ x: locale === 'fr' ? 0 : '50%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{ width: '50%' }}
      />
      <span
        className={`relative z-10 text-sm font-medium transition-colors ${
          locale === 'fr' ? 'text-accent-primary' : 'text-text-secondary'
        }`}
      >
        FR
      </span>
      <span
        className={`relative z-10 text-sm font-medium transition-colors ${
          locale === 'en' ? 'text-accent-primary' : 'text-text-secondary'
        }`}
      >
        EN
      </span>
    </button>
  )
}

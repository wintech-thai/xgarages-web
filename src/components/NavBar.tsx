'use client'

import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { LineIcon } from '@/components/icons/LineIcon'
import { FacebookIcon } from '@/components/icons/FacebookIcon'

const navLinks = [
  { label: 'บริการของเรา', href: '/#services' },
  { label: 'เกี่ยวกับเรา', href: '/#about' },
  { label: 'แผนที่', href: '/#location' },
  { label: 'ผลงาน', href: '/blogs' },
]

const socialLinks = [
  {
    icon: FacebookIcon,
    label: 'Facebook',
    href: 'https://www.facebook.com/xgarages/',
  },
  {
    icon: LineIcon,
    label: 'Add LINE OA',
    href: 'https://line.me/R/ti/p/@750mtppq',
  },
]

export function NavBar() {
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogoClick = () => {
    setIsOpen(false)
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      router.push('/')
    }
  }

  const handleLinkClick = (href: string) => {
    setIsOpen(false)
    if (href.includes('#') && pathname === '/') {
      const anchor = href.split('#')[1]
      setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 150)
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/80 backdrop-blur-lg border-b border-stone-800/70">
      <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 shrink-0"
        >
          <img
            src="/brand/logo.jpg"
            alt="X Garage"
            className="h-10 w-auto rounded-md bg-white p-0.5"
          />
        </motion.button>

        <div className="hidden md:flex items-center justify-between flex-1 ml-12">
          <div className="flex items-center gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-stone-300 hover:text-white hover:bg-stone-800/60 transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-2 rounded-lg text-stone-400 hover:text-primary-400 hover:bg-stone-800/60 transition-all"
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </a>
                )
              })}
            </div>
            <a
              href="/contact-us"
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                pathname === '/contact-us'
                  ? 'border border-primary-500/60 bg-primary-500/10 text-primary-300'
                  : 'text-white bg-primary-600 hover:bg-primary-500'
              }`}
            >
              ติดต่อเรา
            </a>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800/60 transition-colors"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-stone-800/70 bg-stone-950"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="block px-4 py-3 rounded-lg text-sm font-medium text-stone-300 hover:text-white hover:bg-stone-800/60 transition-all"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-1.5 px-4 pt-1">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="p-2 rounded-lg text-stone-400 hover:text-primary-400 hover:bg-stone-800/60 transition-all"
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </a>
                  )
                })}
              </div>
              <a
                href="/contact-us"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-sm font-semibold text-white bg-primary-600 hover:bg-primary-500 transition-all"
              >
                ติดต่อเรา
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

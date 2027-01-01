'use client'

import { useRouter, usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'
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
    color: 'text-[#1877F2]',
  },
  {
    icon: LineIcon,
    label: 'Add LINE OA',
    href: 'https://line.me/R/ti/p/@750mtppq',
    color: 'text-[#06C755]',
  },
]

const contactInfo = [
  { icon: Mail, text: 'contact@x-garages.com', href: 'mailto:contact@x-garages.com' },
  { icon: Phone, text: '094-249-4880', href: 'tel:+66942494880' },
  {
    icon: MapPin,
    text: 'X Garages',
    text2: 'ปากซอยเสรีไทย 4 แขวงคลองกุ่ม เขตบึงกุ่ม กรุงเทพฯ 10240',
    href: '/#location',
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
}

export function SiteFooter() {
  const router = useRouter()
  const pathname = usePathname()

  const handleLogoClick = () => {
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      router.push('/')
    }
  }

  return (
    <footer className="relative bg-stone-950 border-t border-stone-800">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={handleLogoClick}
              className="flex items-center gap-2.5"
            >
              <img
                src="/brand/logo.png"
                alt="X Garages"
                className="h-9 w-auto"
              />
            </motion.button>
            <p className="text-stone-400 text-base leading-relaxed max-w-sm">
              ศูนย์บริการซ่อมรถยนต์ครบวงจร ดูแลรถของคุณด้วยทีมช่างมืออาชีพ
            </p>
            <div className="flex items-center gap-1.5 pt-1">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`p-2 rounded-lg hover:bg-stone-800/60 transition-all ${social.color}`}
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                )
              })}
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-3">
            <h3 className="text-sm font-semibold text-white">เมนู</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <motion.li key={link.href} whileHover={{ x: 5 }} className="text-stone-400 hover:text-primary-400 text-base transition-colors">
                  <a href={link.href}>{link.label}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div id="contact" {...fadeUp} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-3">
            <h3 className="text-sm font-semibold text-white">ติดต่อเรา</h3>
            <div className="space-y-3">
              {contactInfo.map((contact, i) => {
                const Icon = contact.icon
                return (
                  <motion.a
                    key={i}
                    href={contact.href}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-3 text-stone-400 hover:text-primary-400 transition-colors group"
                  >
                    <Icon className="w-4 h-4 group-hover:text-primary-400 shrink-0 mt-0.5" />
                    <span className="text-base">
                      {contact.text}
                      {'text2' in contact && contact.text2 && <><br />{contact.text2}</>}
                    </span>
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <p className="text-stone-500 text-sm">© {new Date().getFullYear()} X Garages</p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-primary-600 via-amber-400 to-primary-600" />
    </footer>
  )
}

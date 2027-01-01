'use client'

import { motion } from 'framer-motion'
import {
  Clock,
  Phone,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'
import { NavBar } from '@/components/NavBar'
import { SiteFooter } from '@/components/SiteFooter'
import { LineIcon } from '@/components/icons/LineIcon'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
}

const services = [
  { photo: '/brand/photos/genuine-parts.jpg', title: 'เปลี่ยนถ่ายน้ำมันเครื่อง', desc: 'บริการเช็กและเปลี่ยนถ่ายน้ำมันเครื่องตามระยะ ด้วยน้ำมันคุณภาพ' },
  { photo: '/brand/photos/bay-lift-service.jpg', title: 'เช็คช่วงล่าง', desc: 'ตรวจเช็คระบบช่วงล่าง โช้คอัพ ลูกหมาก เพื่อการขับขี่ที่ปลอดภัย' },
  { photo: '/brand/photos/hero-bg-engine.jpg', title: 'ซ่อมเครื่องยนต์', desc: 'วิเคราะห์และซ่อมเครื่องยนต์โดยช่างผู้มีประสบการณ์' },
  { photo: '/brand/photos/disassembly-parts.jpg', title: 'ซ่อมสีและตัวถัง', desc: 'งานเคาะ พ่นสี ซ่อมตัวถังให้กลับมาสวยเหมือนใหม่' },
  { photo: '/brand/photos/storefront-day.jpg', title: 'ระบบแอร์รถยนต์', desc: 'ตรวจเช็คและซ่อมระบบแอร์ให้เย็นฉ่ำทุกการเดินทาง' },
  { photo: '/brand/photos/bay-wheel-rack.jpg', title: 'เช็คระยะตามคู่มือ', desc: 'บริการเช็คระยะตามกำหนดของผู้ผลิตรถยนต์' },
]

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-stone-950">
      <NavBar />

      {/* Hero */}
      <section className="relative isolate min-h-screen flex flex-col items-center justify-center px-6 pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/photos/hero-bg-engine.jpg"
            alt=""
            className="w-full h-full object-cover blur-sm scale-110"
          />
          <div className="absolute inset-0 bg-stone-950/45" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-stone-950 to-transparent" />
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/25 text-primary-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-7"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
            ศูนย์บริการซ่อมรถยนต์ครบวงจร
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight tracking-tight"
          >
            ดูแลรถของคุณ{' '}
            <span className="bg-gradient-to-r from-primary-400 to-amber-300 bg-clip-text text-transparent">
              ด้วยทีมช่างมืออาชีพ
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 text-lg text-stone-100 max-w-xl mx-auto leading-relaxed [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]"
          >
            X Garages บริการซ่อมบำรุงรถยนต์ครบวงจร ตรวจเช็ค แก้ไข ซ่อมแซม
            โดยทีมช่างที่มีประสบการณ์ ใส่ใจทุกรายละเอียดเหมือนรถของเราเอง
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              ติดต่อนัดหมาย
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:+66942494880"
              className="inline-flex items-center gap-2 border border-stone-700 hover:border-primary-500/60 text-stone-200 font-semibold px-6 py-3 rounded-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              094-249-4880
            </a>
            <a
              href="https://line.me/R/ti/p/@750mtppq"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-stone-700 hover:border-primary-500/60 text-stone-200 font-semibold px-6 py-3 rounded-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              <LineIcon className="w-4 h-4" />
              Add LINE OA
            </a>
          </motion.div>
        </div>
      </section>

      {/* Services / What we do */}
      <section id="services" className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">บริการของเรา</h2>
            <p className="mt-3 text-stone-400 max-w-xl mx-auto">
              ครอบคลุมงานซ่อมบำรุงรถยนต์ทุกประเภท ด้วยอุปกรณ์มาตรฐานและช่างที่ไว้ใจได้
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative isolate overflow-hidden rounded-2xl border border-stone-800 hover:border-primary-500/40 transition-colors min-h-[230px] flex flex-col justify-end"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.photo}
                  alt=""
                  className="absolute inset-0 -z-10 w-full h-full object-cover blur-[2px] scale-110 group-hover:scale-100 transition-transform duration-500"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-stone-950 via-stone-950/85 to-stone-950/40" />
                <div className="relative p-6">
                  <h3 className="text-white font-semibold mb-1.5">{s.title}</h3>
                  <p className="text-stone-300 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About / why us */}
      <section id="about" className="relative py-20 px-6 bg-stone-900/30 border-y border-stone-800/70">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-bold text-white mb-4">ทำไมต้อง X Garages</h2>
            <p className="text-stone-400 leading-relaxed mb-6">
              เราเป็นอู่ซ่อมรถที่เน้นความซื่อสัตย์และความโปร่งใส แจ้งราคาและอาการเสียก่อนลงมือซ่อมทุกครั้ง
              พร้อมติดตามผลหลังการซ่อมเพื่อความสบายใจของลูกค้า
            </p>
            <ul className="space-y-3">
              {[
                'แจ้งราคาชัดเจนก่อนซ่อมทุกครั้ง',
                'ช่างมีประสบการณ์ตรงรุ่นรถ',
                'รับประกันงานซ่อมทุกรายการ',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-stone-300">
                  <ShieldCheck className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-stone-900/60 border border-stone-800 rounded-2xl p-7"
          >
            <div className="flex items-center gap-3 mb-5">
              <Clock className="w-5 h-5 text-primary-400" />
              <h3 className="text-white font-semibold">เวลาทำการ</h3>
            </div>
            <div className="space-y-2 text-sm">
              {[
                ['ทุกวัน', '08:30 - 18:00 น.'],
              ].map(([day, time]) => (
                <div key={day} className="flex items-center justify-between py-2 border-b border-stone-800 last:border-0">
                  <span className="text-stone-400">{day}</span>
                  <span className="text-stone-200 font-medium">{time}</span>
                </div>
              ))}
            </div>
            <p className="text-red-400 text-xs mt-4">
              * กรุณาติดต่อทางร้านอีกครั้งเพื่อยืนยันเวลานัดหมาย
            </p>
          </motion.div>
        </div>
      </section>

      {/* Photo gallery */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">บรรยากาศอู่</h2>
            <p className="mt-3 text-stone-400 max-w-xl mx-auto">
              ภาพจริงจากหน้าร้านและงานซ่อมประจำวันของทีมช่าง X Garages
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { src: '/brand/photos/storefront-night.jpg', alt: 'หน้าร้าน X Garages ยามค่ำคืน', caption: 'หน้าร้าน' },
              { src: '/brand/photos/bay-lift-service.jpg', alt: 'ยกรถเช็คช่วงล่าง', caption: 'ยกรถเช็คช่วงล่าง' },
              { src: '/brand/photos/bay-wheel-rack.jpg', alt: 'คลังยางและล้อแม็ก', caption: 'คลังยาง/ล้อแม็ก' },
              { src: '/brand/photos/genuine-parts.jpg', alt: 'อะไหล่แท้ที่ใช้ในการซ่อม', caption: 'อะไหล่แท้ทุกชิ้น' },
            ].map((photo, i) => (
              <motion.div
                key={photo.src}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-stone-800"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/10 to-transparent" />
                <p className="absolute bottom-3 left-3 right-3 text-sm font-medium text-white">{photo.caption}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location / Map */}
      <section id="location" className="relative py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white">แผนที่ร้าน</h2>
            <p className="mt-3 text-stone-400">
              ปากซอยเสรีไทย 4 แขวงคลองกุ่ม เขตบึงกุ่ม กรุงเทพมหานคร 10240
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl overflow-hidden border border-stone-800"
          >
            <iframe
              title="X Garages — ปากซอยเสรีไทย 4 บึงกุ่ม"
              src="https://www.google.com/maps?q=13.775311,100.659340&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>

      {/* Blog teaser */}
      <section className="relative py-20 px-6 bg-stone-900/30 border-y border-stone-800/70">
        <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">ผลงานที่ผ่านมา</h2>
          <p className="text-stone-400 leading-relaxed mb-7">
            ติดตามเคสงานซ่อมและเรื่องราวของเราได้ที่หน้าผลงาน
          </p>
          <a
            href="/blogs"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-6 py-3 rounded-xl transition-all"
          >
            ดูผลงานทั้งหมด
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </section>

      <SiteFooter />
    </main>
  )
}

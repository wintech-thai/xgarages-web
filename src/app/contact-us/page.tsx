export const dynamic = 'force-dynamic'

import { NavBar } from '@/components/NavBar'
import { SiteFooter } from '@/components/SiteFooter'
import { ContactUsForm } from '@/components/ContactUsForm'

// Turnstile's site key is public by design (safe to expose client-side), but
// still read as a plain runtime env var (not NEXT_PUBLIC_) so dev/prod can
// swap it without a rebuild.
export default function ContactUsPage() {
  const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY || ''

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-stone-950">
      <NavBar />
      <section className="relative px-6 pt-32 pb-20">
        <div className="max-w-xl mx-auto">
          <ContactUsForm turnstileSiteKey={turnstileSiteKey} />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}

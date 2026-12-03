import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_CONFIG, CONTACT_MAILTO } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Get in touch with ${SITE_CONFIG.name} for fragrance inquiries, order support, and bespoke consultations.`,
}

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-[var(--bg)]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-12 py-12">
        <div className="text-center space-y-4 mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)] font-semibold">
            Client Concierge
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[var(--text)]">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-xl mx-auto leading-relaxed">
            Have a question about an order, fragrance notes, or gifting? Reach out to our atelier team and we will respond promptly.
          </p>
        </div>

        <div className="bg-[#FAF2EB]/80 border border-[var(--border)] rounded-2xl p-8 sm:p-10 shadow-xs space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[var(--border)]">
            <div className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--accent)] font-semibold">
                Direct Email
              </p>
              <h2 className="font-display text-2xl text-[var(--text)]">
                Atelier Support
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Click below to open your email app directly.
              </p>
            </div>

            <a
              href={CONTACT_MAILTO}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#231008] hover:bg-[#C36F43] text-[#FBEFE6] text-xs sm:text-sm font-medium tracking-wide transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{SITE_CONFIG.contactEmail}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="p-5 rounded-xl bg-[#FDFBF7] border border-[var(--border)] space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] font-semibold">
                Atelier Location
              </p>
              <p className="font-display text-lg text-[var(--text)]">
                {SITE_CONFIG.location}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Nationwide Cash on Delivery across Pakistan
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#FDFBF7] border border-[var(--border)] space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] font-semibold">
                Order Assistance
              </p>
              <p className="font-display text-lg text-[var(--text)]">
                3–5 Business Days
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Include your order number in your email for faster assistance.
              </p>
            </div>
          </div>

          <div className="pt-2 text-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--accent)] font-semibold hover:underline"
            >
              Explore Fragrances →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

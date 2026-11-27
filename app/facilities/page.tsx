'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { FacilitiesSection } from '@/components/FacilitiesSection';
import { FAQSection } from '@/components/FAQSection';
import { Footer } from '@/components/Footer';
import { PrivacyPolicyModal } from '@/components/PrivacyPolicyModal';
import { CookiePolicyModal } from '@/components/CookiePolicyModal';
import { FloatingActions } from '@/components/FloatingActions';
import { MobileStickyBar } from '@/components/MobileStickyBar';

export default function FacilitiesPage() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [cookieOpen, setCookieOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFAF3] dark:bg-[#181210] text-stone-900 dark:text-stone-100 flex flex-col font-sans selection:bg-[#FFE5BF] selection:text-[#F62440] transition-colors duration-300 relative z-10">
      <Header />
      
      {/* Dedicated Landscape Hero Banner Faded only on side edges */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden border-b border-[#FFE5BF]/40">
        
        {/* Background Landscape Photo with Subtle Side Fade */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full fade-sides-mask">
            <Image
              src="/images/dedicated-pages/Venue&FacilitiesHero.webp"
              alt="Raj Resort Patna AC Banquet Hall and Event Venue Infrastructure in Patna"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_55%]"
            />
            {/* Scrim */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/70 pointer-events-none" />
          </div>
        </div>

        {/* Dark Lateral Side Edge Fades */}
        <div className="absolute inset-y-0 left-0 w-8 sm:w-20 md:w-32 bg-gradient-to-r from-black/85 via-black/40 to-transparent z-[2] pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-8 sm:w-20 md:w-32 bg-gradient-to-l from-black/85 via-black/40 to-transparent z-[2] pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <span className="font-cursive text-3xl sm:text-4xl text-[#FFE5BF] tracking-wide block mb-2 drop-shadow-md">
            Comfort, Hospitality & Support
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg leading-tight">
            Banquet Hall &amp; Event Facilities in Patna
          </h1>
          <p className="mt-4 text-stone-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-sans font-normal drop-shadow-sm">
            Host weddings, receptions, engagements, and family functions across 3.5 acres in Patliputra, Patna. Features the Shahi Darbar AC banquet hall (150–500 guests), open celebration lawns (400–1,200+ guests), Ganga River-view dining, 25+ AC rooms, 400+ car parking, and 24/7 generator backup.
          </p>
        </div>
      </section>

      <main className="flex-1">
        <FacilitiesSection />

        {/* Booking & Space Navigation Strip */}
        <section className="py-10 bg-[#FFF8EE] dark:bg-[#1E1411] border-t border-[#FFE5BF]/60 dark:border-[#352520]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
                Book Our Banquet Hall or Celebration Lawn
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-1">
                Check available dates for weddings, receptions, and family functions near Kurji Mor, Patna.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <Link href="/weddings" className="px-4 py-2 rounded-xl bg-white dark:bg-[#201714] border border-[#FFE5BF] dark:border-[#352520] text-xs font-semibold text-stone-800 dark:text-stone-100 hover:border-[#F62440] hover:text-[#F62440] transition-colors">
                Wedding Lawns
              </Link>
              <Link href="/contact" className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F62440] to-[#D81B34] text-white text-xs font-semibold hover:opacity-95 transition-opacity">
                Enquire &amp; Book Dates
              </Link>
            </div>
          </div>
        </section>

        <FAQSection />
      </main>

      <Footer
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenCookies={() => setCookieOpen(true)}
      />
      <PrivacyPolicyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <CookiePolicyModal isOpen={cookieOpen} onClose={() => setCookieOpen(false)} />
      <FloatingActions />
      <MobileStickyBar />
    </div>
  );
}

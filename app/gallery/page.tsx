'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { GallerySection } from '@/components/GallerySection';
import { InstagramReelsSection } from '@/components/InstagramReelsSection';
import { Footer } from '@/components/Footer';
import { PrivacyPolicyModal } from '@/components/PrivacyPolicyModal';
import { CookiePolicyModal } from '@/components/CookiePolicyModal';
import { FloatingActions } from '@/components/FloatingActions';
import { MobileStickyBar } from '@/components/MobileStickyBar';

export default function GalleryPage() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [cookieOpen, setCookieOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFAF3] dark:bg-[#181210] text-stone-900 dark:text-stone-100 flex flex-col font-sans selection:bg-[#FFE5BF] selection:text-[#F62440] transition-colors duration-300 relative z-10">
      <Header />
      
      {/* Dedicated Landscape Hero Banner Faded on Side Edges Only */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden border-b border-[#FFE5BF]/40">
        
        {/* Background Landscape Photo with Subtle Side Fade */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full fade-sides-mask">
            <Image
              src="/images/dedicated-pages/GallaryHero.webp"
              alt="Raj Resort Patna Wedding Lawns and Banquet Hall Ceremony Photo Gallery"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_15%]"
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
            Memories That Stay with You Forever
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg leading-tight">
            Real Moments from Real Weddings
          </h1>
          <p className="mt-4 text-stone-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-sans font-normal drop-shadow-sm">
            Here are actual photographs from weddings celebrated at Raj Resort: the long flower entrance, the sacred mandap, the sparkling chandeliers, and families celebrating under the open Patna sky.
          </p>
        </div>
      </section>

      <main className="flex-1">
        <GallerySection isLandingPage={false} />
        
        {/* Instagram Reels Video Gallery */}
        <section className="py-16 sm:py-20 bg-[#FFFAF3] dark:bg-[#181210] border-t border-[#FFE5BF]/60 dark:border-[#352520] transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <InstagramReelsSection
              title="Featured Wedding Reels & Live Highlights"
              subtitle="Watch real couples, baraat arrivals, and evening celebrations filmed at Raj Resort Patna."
            />
          </div>
        </section>

        {/* Wedding Enquiry CTA */}
        <section className="py-10 bg-[#FFF8EE] dark:bg-[#1E1411] border-t border-[#FFE5BF]/60 dark:border-[#352520]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
                Planning a Wedding or Family Celebration in Patna?
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-1">
                Explore our open celebration lawns and AC banquet hall or contact our desk for available dates.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <Link href="/weddings" className="px-4 py-2 rounded-xl bg-white dark:bg-[#201714] border border-[#FFE5BF] dark:border-[#352520] text-xs font-semibold text-stone-800 dark:text-stone-100 hover:border-[#F62440] hover:text-[#F62440] transition-colors">
                Explore Wedding Lawns
              </Link>
              <Link href="/contact" className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F62440] to-[#D81B34] text-white text-xs font-semibold hover:opacity-95 transition-opacity">
                Enquire for Wedding Dates
              </Link>
            </div>
          </div>
        </section>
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

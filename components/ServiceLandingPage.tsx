'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Calendar, MapPin, CheckCircle2, Users } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PrivacyPolicyModal } from '@/components/PrivacyPolicyModal';
import { CookiePolicyModal } from '@/components/CookiePolicyModal';
import { FloatingActions } from '@/components/FloatingActions';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { RESORT_DATA } from '@/data/resort-data';
import type { ServicePageConfig } from '@/data/service-pages';

export const ServiceLandingPage: React.FC<{ config: ServicePageConfig }> = ({ config }) => {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [cookieOpen, setCookieOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFAF3] dark:bg-[#181210] text-stone-900 dark:text-stone-100 flex flex-col font-sans selection:bg-[#FFE5BF] selection:text-[#F62440] transition-colors duration-300 relative z-10">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden border-b border-[#FFE5BF]/40">
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full fade-sides-mask">
            <Image
              src={config.heroImage}
              alt={config.heroAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/75 pointer-events-none" />
          </div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <span className="font-cursive text-3xl sm:text-4xl text-[#FFE5BF] tracking-wide block mb-2 drop-shadow-md">
            {config.kicker}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-lg leading-tight">
            {config.h1}
          </h1>
          <p className="mt-4 text-stone-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
            {config.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-[#FFE5BF] font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4" /> {config.capacityLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4" /> Gate No. 62, Kurji Mor, Patliputra, Patna
            </span>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`https://wa.me/${RESORT_DATA.whatsappNumber}?text=${encodeURIComponent(
                `Hello Raj Resort Patna, I would like to enquire about ${config.breadcrumbName} availability and dates.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#F62440] to-[#D81B34] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-xl shadow-lg hover:opacity-95 transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Check Available Dates</span>
            </a>
            <a
              href={`tel:${RESORT_DATA.phone.replace(/\s+/g, '')}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/15 hover:bg-white/25 border border-[#FFE5BF]/40 text-white text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-xl backdrop-blur-md transition-all"
            >
              <Phone className="w-4 h-4 text-[#FFE5BF]" />
              <span>Call {RESORT_DATA.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* Highlights Section */}
        <section className="py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-900 dark:text-stone-50 text-center mb-10">
              Verified Facilities &amp; Highlights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {config.highlights.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-white dark:bg-[#201714] border border-[#FFE5BF] dark:border-[#352520] shadow-xs"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#F62440] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="py-14 bg-[#FFF8EE] dark:bg-[#1E1411] border-y border-[#FFE5BF]/60 dark:border-[#352520]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-50 text-center mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {config.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="p-5 rounded-2xl bg-white dark:bg-[#201714] border border-[#FFE5BF] dark:border-[#352520]"
                >
                  <h3 className="font-serif text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Links Strip */}
        <section className="py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 mb-4">
              Explore More at Raj Resort Patna
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/weddings" className="px-4 py-2 rounded-xl bg-white dark:bg-[#201714] border border-[#FFE5BF] dark:border-[#352520] text-xs font-semibold hover:border-[#F62440] hover:text-[#F62440] transition-colors">
                Wedding Lawns
              </Link>
              <Link href="/facilities" className="px-4 py-2 rounded-xl bg-white dark:bg-[#201714] border border-[#FFE5BF] dark:border-[#352520] text-xs font-semibold hover:border-[#F62440] hover:text-[#F62440] transition-colors">
                Banquet &amp; Facilities
              </Link>
              <Link href="/gallery" className="px-4 py-2 rounded-xl bg-white dark:bg-[#201714] border border-[#FFE5BF] dark:border-[#352520] text-xs font-semibold hover:border-[#F62440] hover:text-[#F62440] transition-colors">
                Photo Gallery
              </Link>
              <Link href="/location" className="px-4 py-2 rounded-xl bg-white dark:bg-[#201714] border border-[#FFE5BF] dark:border-[#352520] text-xs font-semibold hover:border-[#F62440] hover:text-[#F62440] transition-colors">
                Kurji Mor Directions
              </Link>
              <Link href="/contact" className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F62440] to-[#D81B34] text-white text-xs font-semibold hover:opacity-95 transition-opacity">
                Contact &amp; Booking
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
};

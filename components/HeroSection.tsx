'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Users, ShieldCheck, MapPin, Sparkles, UtensilsCrossed, Star, ExternalLink, Send } from 'lucide-react';
import { RESORT_DATA } from '@/data/resort-data';

export const HeroSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [eventType, setEventType] = useState('Wedding / Reception');
  const [formError, setFormError] = useState('');

  const handleQuickEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 8) {
      setFormError('Please enter your name and valid phone number.');
      return;
    }
    setFormError('');
    const msg = `Hello Raj Resort Patna, I would like to enquire about dates.\n• Name: ${name.trim()}\n• Phone: ${phone.trim()}\n• Event: ${eventType}\n• Date: ${date || 'Flexible'}`;
    window.open(`https://wa.me/${RESORT_DATA.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-14 select-none">
      
      {/* Background Media: Muted Looping Reel Video */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero-poster.webp"
          className="w-full h-full object-cover object-center"
        >
          <source src="/LandingHeroReel.mp4" type="video/mp4" />
          <source src="/LandingHeroSection.mp4" type="video/mp4" />
        </video>

        {/* Darker Ambient Scrim for high text contrast */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/75 via-black/60 to-black/85 pointer-events-none" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/75 via-black/45 to-black/35 pointer-events-none" />
      </div>

      {/* Lateral Side Edge Fades */}
      <div className="absolute inset-y-0 left-0 w-8 sm:w-20 md:w-32 bg-gradient-to-r from-black/85 via-black/40 to-transparent z-[2] pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-8 sm:w-20 md:w-32 bg-gradient-to-l from-black/85 via-black/40 to-transparent z-[2] pointer-events-none" />

      {/* Content Container: Left-aligned Copy + Transparent Quick Enquiry Box */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 text-left flex flex-col items-start">
            <span className="font-cursive text-2xl sm:text-3xl md:text-4xl text-[#FFE5BF] tracking-wide block drop-shadow-md mb-1.5">
              Celebrations Built Around Family
            </span>

            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs uppercase tracking-[0.22em] font-semibold text-stone-200 drop-shadow-sm mb-3">
              <MapPin className="w-3.5 h-3.5 text-[#FFE5BF] shrink-0" />
              <span>Kurji Mor · Patliputra · Patna</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12] drop-shadow-lg">
              Best Resort in Patna for Weddings &amp; Events
              <span className="block text-base sm:text-xl md:text-2xl font-normal text-[#FFE5BF] mt-2 font-serif italic">
                3.5 Acres of Open Lawns, AC Banquet Hall, Ganga River-View Dining &amp; 400+ Car Parking
              </span>
            </h1>

            <p className="mt-3 sm:mt-4 text-stone-200 text-xs sm:text-base max-w-xl leading-relaxed font-sans font-normal drop-shadow-md">
              Widely rated among the best resorts in Patna, <strong className="text-white font-semibold">Raj Resort</strong> near Gate No. 62 at Kurji Mor, Patliputra offers expansive outdoor celebration lawns for 400 to 1,200+ guests, a luxury air-conditioned banquet hall, and 25+ rooms for visiting relatives.
            </p>

            {/* Action Buttons */}
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto">
              <a
                href={`https://wa.me/${RESORT_DATA.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Raj Resort Patna, I would like to check wedding lawn and banquet date availability for our family event.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#F62440] to-[#D81B34] hover:from-[#E01A35] hover:to-[#BF132A] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-xl shadow-[0_8px_25px_rgba(246,36,64,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer border border-white/20"
              >
                <Calendar className="w-4 h-4 text-white" />
                <span>Check Available Dates</span>
              </a>

              <Link
                href="/weddings"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white/15 hover:bg-white/25 border border-[#FFE5BF]/40 text-white hover:text-stone-100 transition-all text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-xl backdrop-blur-md cursor-pointer"
              >
                <span>View Lawns &amp; Banquets</span>
                <ArrowRight className="w-4 h-4 text-[#FFE5BF]" />
              </Link>
            </div>

            {/* Trust Badges Row */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.google.com/maps/place/RAJ+RESORT/@25.6393699,85.1101773,608m/data=!3m1!1e3!4m24!1m13!3m12!1s0x39ed598ff5dfa4cf:0xb9409840a0507522!2sRAJ+RESORT!5m3!1s2026-11-18!4m1!1i2!8m2!3d25.6391525!4d85.1102531!9m1!1b1!16s%2Fg%2F11pvch6p79!3m9!1s0x39ed598ff5dfa4cf:0xb9409840a0507522!5m3!1s2026-11-18!4m1!1i2!8m2!3d25.6391525!4d85.1102531!16s%2Fg%2F11pvch6p79?entry=ttu&g_ep=EgoyMDI2MTExNS4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 hover:bg-black/70 border border-[#FFE5BF]/40 backdrop-blur-md text-stone-100 transition-all cursor-pointer shadow-lg"
                title="View verified 4.5-star rating on Google Maps"
              >
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.17 0 9.97 0 12s.45 3.83 1.25 5.42l4.03-3.15z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                </svg>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                  <div className="relative w-3 h-3">
                    <Star className="w-3 h-3 text-stone-500 fill-stone-500/40" />
                    <div className="absolute inset-0 overflow-hidden w-1/2">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#FFE5BF]">4.5</span>
                <span className="text-[10px] text-stone-300">(1,400+ reviews)</span>
              </a>

              <a
                href="https://sheeshmahalresorts.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] text-[#FFE5BF] hover:text-white bg-black/45 hover:bg-black/65 border border-[#FFE5BF]/30 px-3 py-1.5 rounded-full backdrop-blur-md transition-all group"
              >
                <span className="opacity-80">Sister Brand:</span>
                <span className="font-bold underline underline-offset-2">Sheesh Mahal Resorts</span>
                <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Transparent Quick Enquiry Form Box */}
          <div className="lg:col-span-5 w-full max-w-md lg:max-w-none mx-auto">
            <form
              onSubmit={handleQuickEnquiry}
              className="p-5 sm:p-6 rounded-2xl bg-black/35 backdrop-blur-md border border-[#FFE5BF]/30 shadow-2xl space-y-3.5 text-left"
            >
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#FFE5BF] block">
                  Quick Date Enquiry
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-0.5">
                  Check Availability on WhatsApp
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Your Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-stone-300 text-xs sm:text-sm focus:outline-none focus:border-[#FFE5BF]"
                />
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-stone-300 text-xs sm:text-sm focus:outline-none focus:border-[#FFE5BF]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  aria-label="Event Type"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/20 text-white text-xs sm:text-sm focus:outline-none focus:border-[#FFE5BF]"
                >
                  <option value="Wedding / Reception">Wedding / Reception</option>
                  <option value="Engagement / Sagai">Engagement / Sagai</option>
                  <option value="Birthday / Anniversary">Birthday / Anniversary</option>
                  <option value="Corporate Event">Corporate Event</option>
                </select>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  aria-label="Preferred Event Date"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs sm:text-sm focus:outline-none focus:border-[#FFE5BF] [color-scheme:dark]"
                />
              </div>

              {formError && (
                <p className="text-[11px] text-rose-300 font-medium">{formError}</p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs sm:text-sm font-bold tracking-wider uppercase rounded-xl shadow-lg transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Enquiry to WhatsApp</span>
              </button>
            </form>
          </div>

        </div>

        {/* Confirmed Key Venue Highlights */}
        <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/20 w-full grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
          <div className="flex flex-col items-center justify-center gap-1 text-stone-200">
            <Sparkles className="w-4 h-4 text-[#FFE5BF]" />
            <span className="text-xs sm:text-sm font-semibold">3.5-Acre Property</span>
            <span className="text-[10px] text-stone-300">Open Lawns &amp; Banquets</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 text-stone-200">
            <ShieldCheck className="w-4 h-4 text-[#FFE5BF]" />
            <span className="text-xs sm:text-sm font-semibold">400+ Car Parking</span>
            <span className="text-[10px] text-stone-300">Dedicated Valet Facility</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 text-stone-200">
            <UtensilsCrossed className="w-4 h-4 text-[#FFE5BF]" />
            <span className="text-xs sm:text-sm font-semibold">Ganga-View Dining</span>
            <span className="text-[10px] text-stone-300">Scenic Dine-In Area</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 text-stone-200">
            <Users className="w-4 h-4 text-[#FFE5BF]" />
            <span className="text-xs sm:text-sm font-semibold">25+ Guest Rooms</span>
            <span className="text-[10px] text-stone-300">On-Site Accommodation</span>
          </div>
        </div>

      </div>

    </section>
  );
};

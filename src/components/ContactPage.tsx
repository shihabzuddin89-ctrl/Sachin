import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeConfig, AlbumFolder, PhotoItem } from '../types';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Check,
  Instagram,
} from 'lucide-react';
import { getOptimizedImageUrl } from '../utils/cloudinary';

interface ContactPageProps {
  config: ThemeConfig;
  onNavigate?: (page: string) => void;
  folders?: AlbumFolder[];
  photos?: PhotoItem[];
}

const FALLBACK_BG_IMAGE =
  'https://res.cloudinary.com/tz46tqpi/image/upload/f_auto,q_auto:good,w_1600,c_limit/imgg_2.jpg';

export default function ContactPage({ config, onNavigate, folders, photos }: ContactPageProps) {
  const isDarkMode = config.themeMode === 'dark';
  const studioName = config.studioName || 'The Knot Collective';

  const instagramLink =
    config.instagramUrl?.trim() && !config.instagramUrl.includes('souravguptafilm')
      ? config.instagramUrl.trim()
      : 'https://www.instagram.com/theknotcollective.uk/';

  // Pick a wide landscape wedding photo from the studio's own portfolio for an authentic backdrop
  const bgImageUrl = useMemo(() => {
    const landscapePhoto = photos?.find(
      (p) => p.aspectRatio === '3/2' || p.aspectRatio === 'landscape'
    );
    const candidate = landscapePhoto?.url || folders?.[0]?.coverImage || FALLBACK_BG_IMAGE;
    return getOptimizedImageUrl(candidate, 1600);
  }, [photos, folders]);

  // Form State
  const [formData, setFormData] = useState({
    partnerOneFirst: '',
    partnerOneLast: '',
    partnerTwoFirst: '',
    email: '',
    phone: '',
    weddingDate: '',
    weddingLocation: '',
    serviceInterest: '',
    referralSource: '',
    weddingDetails: '',
  });

  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 600);
  };

  const handleResetForm = () => {
    setFormSubmitted(false);
    setFormData({
      partnerOneFirst: '',
      partnerOneLast: '',
      partnerTwoFirst: '',
      email: '',
      phone: '',
      weddingDate: '',
      weddingLocation: '',
      serviceInterest: '',
      referralSource: '',
      weddingDetails: '',
    });
  };

  const labelClass = `block text-[0.7rem] font-mono uppercase tracking-[0.18em] mb-2 ${
    isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
  }`;

  const inputClass = `w-full px-4 py-3 rounded-lg text-sm font-sans transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-[#C5A880] focus:border-[#C5A880] ${
    isDarkMode
      ? 'bg-white/[0.06] text-white placeholder-zinc-500 border border-white/15 hover:border-white/25'
      : 'bg-white/90 text-zinc-900 placeholder-zinc-400 border border-zinc-300 hover:border-zinc-400 shadow-xs'
  }`;

  const optionClass = isDarkMode ? 'bg-[#0B0C10] text-white' : 'bg-white text-zinc-900';

  return (
    <div
      className={`relative min-h-screen pt-28 sm:pt-32 pb-24 overflow-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-[#060709] text-white' : 'bg-[#F7F6F2] text-zinc-900'
      }`}
    >
      {/* Full-bleed atmospheric wedding background image */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <img
          src={bgImageUrl}
          alt=""
          className={`w-full h-full object-cover object-center scale-[1.03] transition-opacity duration-700 ${
            isDarkMode ? 'opacity-35' : 'opacity-20'
          }`}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div
          className={
            isDarkMode
              ? 'absolute inset-0 bg-gradient-to-b from-[#060709]/80 via-[#060709]/72 to-[#060709]'
              : 'absolute inset-0 bg-gradient-to-b from-[#F7F6F2]/80 via-[#F7F6F2]/85 to-[#F7F6F2]'
          }
        />
        {/* Subtle warm editorial halo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[56rem] h-[28rem] rounded-full bg-[#C5A880]/[0.09] blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        {/* Decorative Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-3 text-[0.65rem] font-mono tracking-[0.38em] text-[#C5A880] uppercase">
            <span className="w-8 h-px bg-[#C5A880]/60" />
            <span>Commissions &amp; Inquiries</span>
            <span className="w-8 h-px bg-[#C5A880]/60" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light tracking-tight leading-[1.1]">
            Let&apos;s Create{' '}
            <span className="italic text-[#C5A880]">Magic</span>
          </h1>

          <p
            className={`text-sm sm:text-base font-sans leading-relaxed tracking-wide ${
              isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
            }`}
          >
            We take on a limited number of celebrations each season so every couple receives calm guidance, unhurried craft, and deeply personal storytelling.
          </p>

          {/* Subtle decorative diamond rule */}
          <div className="pt-2 flex items-center justify-center gap-3" aria-hidden="true">
            <span className={`w-16 h-px ${isDarkMode ? 'bg-white/15' : 'bg-zinc-900/15'}`} />
            <span className="w-1.5 h-1.5 rotate-45 border border-[#C5A880]/80" />
            <span className={`w-16 h-px ${isDarkMode ? 'bg-white/15' : 'bg-zinc-900/15'}`} />
          </div>
        </motion.div>

        {/* Main Content Grid — Form FIRST on mobile, balanced 2-column split on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* STUDIO DETAILS COLUMN (Second on mobile, Left on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className={`order-2 lg:order-1 lg:col-span-5 rounded-2xl border backdrop-blur-md p-7 sm:p-9 space-y-9 ${
              isDarkMode
                ? 'bg-[#0B0C10]/70 border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.45)]'
                : 'bg-white/80 border-zinc-900/10 shadow-xl'
            }`}
          >
            {/* 1. WHY BOOK */}
            <div className="space-y-4">
              <h2
                className={`text-2xl font-serif font-light tracking-wide uppercase leading-tight ${
                  isDarkMode ? 'text-white' : 'text-zinc-900'
                }`}
              >
                WHY BOOK {studioName.toUpperCase()}?
              </h2>
              <p
                className={`text-base font-serif italic ${
                  isDarkMode ? 'text-[#F5F2EB]/85' : 'text-zinc-600'
                }`}
              >
                You only do this once. Let&apos;s make it unforgettable.
              </p>

              <ul
                className={`space-y-3 text-sm font-sans leading-relaxed tracking-wide ${
                  isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>One team for your photos and film</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>Personalised invitation website for your wedding</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>Experienced in multicultural weddings</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>2 photographers &amp; 2 videographers with Deluxe</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>12 hours coverage with Deluxe, so we stay till the last dance</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] shrink-0 mt-2" />
                  <span>Personalised video book with Deluxe</span>
                </li>
              </ul>
            </div>

            <div className={`border-t ${isDarkMode ? 'border-white/10' : 'border-zinc-900/10'}`} />

            {/* 2. EVERY PACKAGE INCLUDES */}
            <div className="space-y-4">
              <h3
                className={`text-xl font-serif font-light tracking-wide ${
                  isDarkMode ? 'text-white' : 'text-zinc-900'
                }`}
              >
                Every package includes:
              </h3>
              <ul
                className={`space-y-3 text-sm font-sans leading-relaxed tracking-wide ${
                  isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5 stroke-[1.75]" />
                  <span>Personalised invitation website</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5 stroke-[1.75]" />
                  <span>16GB USB drive engraved with your names</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5 stroke-[1.75]" />
                  <span>Netflix-style film</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5 stroke-[1.75]" />
                  <span>High-resolution digital photo gallery</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5 stroke-[1.75]" />
                  <span>Drone footage (weather permitting)</span>
                </li>
              </ul>
            </div>

            <div className={`border-t ${isDarkMode ? 'border-white/10' : 'border-zinc-900/10'}`} />

            {/* 3. MORE LOVE, LESS SPEND */}
            <div className="space-y-4">
              <h2
                className={`text-xl font-serif font-light tracking-wide uppercase ${
                  isDarkMode ? 'text-white' : 'text-zinc-900'
                }`}
              >
                MORE LOVE, LESS SPEND
              </h2>
              <ul
                className={`divide-y text-sm font-sans leading-relaxed tracking-wide ${
                  isDarkMode
                    ? 'divide-white/10 text-zinc-300'
                    : 'divide-zinc-900/10 text-zinc-700'
                }`}
              >
                <li className="pb-3 flex items-baseline gap-3.5">
                  <span className="w-10 shrink-0 font-serif text-lg font-light text-[#C5A880] tabular-nums">
                    10%
                  </span>
                  <span>off our first 10 Deluxe bookings of 2027</span>
                </li>
                <li className="py-3 flex items-baseline gap-3.5">
                  <span className="w-10 shrink-0 font-serif text-lg font-light text-[#C5A880] tabular-nums">
                    5%
                  </span>
                  <span>off when you pay in full</span>
                </li>
                <li className="py-3 flex items-baseline gap-3.5">
                  <span className="w-10 shrink-0 font-serif text-lg font-light text-[#C5A880] tabular-nums">
                    5%
                  </span>
                  <span>off for Blue Light workers</span>
                </li>
                <li className="pt-3 flex items-baseline gap-3.5">
                  <span
                    className="w-10 shrink-0 font-serif text-lg text-[#C5A880] leading-none"
                    aria-hidden="true"
                  >
                    &mdash;
                  </span>
                  <span>Special rates for winter and weekday weddings</span>
                </li>
              </ul>

              <p
                className={`pt-2 text-xs font-sans font-bold tracking-wide ${
                  isDarkMode ? 'text-white' : 'text-zinc-900'
                }`}
              >
                *Only one discount can be used per booking.
              </p>
            </div>

            {/* Subtle Instagram footer link */}
            <div
              className={`pt-5 border-t flex items-center justify-between gap-4 ${
                isDarkMode ? 'border-white/10' : 'border-zinc-900/10'
              }`}
            >
              <span
                className={`text-xs font-sans tracking-wide ${
                  isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                Typical reply within 24 hours
              </span>
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] hover:text-[#C5A880] transition-colors ${
                  isDarkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
            </div>
          </motion.div>

          {/* INQUIRY FORM COLUMN (FIRST on mobile, Right on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className={`order-1 lg:order-2 lg:col-span-7 relative rounded-2xl border backdrop-blur-md p-6 sm:p-10 md:p-11 ${
              isDarkMode
                ? 'bg-[#0B0C10]/82 border-[#C5A880]/25 shadow-[0_30px_90px_rgba(0,0,0,0.6)]'
                : 'bg-white/88 border-[#C5A880]/35 shadow-2xl'
            }`}
          >
            {/* Decorative hairline champagne-gold corner brackets */}
            <span
              className="absolute top-3.5 left-3.5 w-5 h-5 border-t border-l border-[#C5A880]/60 pointer-events-none rounded-tl-xs"
              aria-hidden="true"
            />
            <span
              className="absolute top-3.5 right-3.5 w-5 h-5 border-t border-r border-[#C5A880]/60 pointer-events-none rounded-tr-xs"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-3.5 left-3.5 w-5 h-5 border-b border-l border-[#C5A880]/60 pointer-events-none rounded-bl-xs"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-3.5 right-3.5 w-5 h-5 border-b border-r border-[#C5A880]/60 pointer-events-none rounded-br-xs"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              {formSubmitted ? (
                /* Success Message */
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="py-10 sm:py-16 text-center space-y-6"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#C5A880]/15 border border-[#C5A880]/40 text-[#C5A880] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 stroke-[1.5]" />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-3xl sm:text-4xl font-serif font-light tracking-wide">
                      Inquiry Received
                    </h3>
                    <p
                      className={`text-sm max-w-md mx-auto leading-relaxed ${
                        isDarkMode ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      Thank you for sharing your date with us, {formData.partnerOneFirst || 'friend'}! We check availability immediately and will respond within 24 hours with custom pricing and brochure details.
                    </p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-7 py-3 rounded-full border border-[#C5A880]/60 text-[#C5A880] hover:bg-[#C5A880]/10 text-xs font-mono uppercase tracking-[0.2em] transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate('portfolio')}
                        className="px-7 py-3 rounded-full bg-[#C5A880] hover:bg-[#D4B48F] text-[#060709] text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
                      >
                        Explore Portfolio
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                /* Decorative Inquiry Form */
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className={`pb-5 border-b ${isDarkMode ? 'border-white/10' : 'border-zinc-900/10'}`}>
                    <h2
                      className={`text-2xl sm:text-3xl font-serif font-light tracking-wide ${
                        isDarkMode ? 'text-white' : 'text-zinc-900'
                      }`}
                    >
                      Tell Us About Your Day
                    </h2>
                    <p
                      className={`mt-1.5 text-xs sm:text-sm font-sans tracking-wide ${
                        isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      Share a few details below and we&apos;ll send over our availability and bespoke collection guide.
                    </p>
                  </div>

                  {/* Partner One First & Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className={labelClass}>
                        Partner One first name<span className="text-[#C5A880] ml-0.5">*</span>
                      </label>
                      <input
                        type="text"
                        name="partnerOneFirst"
                        required
                        value={formData.partnerOneFirst}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Partner One last name<span className="text-[#C5A880] ml-0.5">*</span>
                      </label>
                      <input
                        type="text"
                        name="partnerOneLast"
                        required
                        value={formData.partnerOneLast}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Partner Two First Name */}
                  <div>
                    <label className={labelClass}>Partner Two first name</label>
                    <input
                      type="text"
                      name="partnerTwoFirst"
                      value={formData.partnerTwoFirst}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className={labelClass}>
                        Email address<span className="text-[#C5A880] ml-0.5">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Phone number<span className="text-[#C5A880] ml-0.5">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Backup if email has a typo"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Wedding Date & Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className={labelClass}>
                        When is your wedding?<span className="text-[#C5A880] ml-0.5">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          name="weddingDate"
                          required
                          value={formData.weddingDate}
                          onChange={handleChange}
                          className={`${inputClass} pr-10 appearance-none ${
                            isDarkMode ? '[color-scheme:dark]' : ''
                          }`}
                          placeholder="Select date"
                        />
                        <CalendarIcon
                          className={`w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                            isDarkMode ? 'text-[#C5A880]/80' : 'text-zinc-500'
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>Where are you getting married?</label>
                      <input
                        type="text"
                        name="weddingLocation"
                        value={formData.weddingLocation}
                        onChange={handleChange}
                        placeholder="Country & venue"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Service & Referral */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className={labelClass}>Service of interest</label>
                      <div className="relative">
                        <select
                          name="serviceInterest"
                          value={formData.serviceInterest}
                          onChange={handleChange}
                          className={`${inputClass} pr-10 appearance-none cursor-pointer`}
                        >
                          <option value="" className={optionClass}>Select</option>
                          <option value="photo-cinema-bundle" className={optionClass}>Photo &amp; Cinema Bundle</option>
                          <option value="photography-only" className={optionClass}>Photography Only</option>
                          <option value="cinema-only" className={optionClass}>Cinema Only</option>
                          <option value="elopement" className={optionClass}>Elopement &amp; Intimate Union</option>
                          <option value="engagement" className={optionClass}>Engagement Session</option>
                        </select>
                        <ChevronDown
                          className={`w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                            isDarkMode ? 'text-[#C5A880]/80' : 'text-zinc-500'
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>
                        How did you find us?<span className="text-[#C5A880] ml-0.5">*</span>
                      </label>
                      <div className="relative">
                        <select
                          name="referralSource"
                          required
                          value={formData.referralSource}
                          onChange={handleChange}
                          className={`${inputClass} pr-10 appearance-none cursor-pointer`}
                        >
                          <option value="" className={optionClass}>Select</option>
                          <option value="instagram" className={optionClass}>Instagram (@theknotcollective.uk)</option>
                          <option value="google" className={optionClass}>Google Search</option>
                          <option value="friend" className={optionClass}>Word of Mouth / Friend Referral</option>
                          <option value="venue" className={optionClass}>Wedding Venue / Vendor Recommendation</option>
                          <option value="tiktok" className={optionClass}>TikTok / Social Media</option>
                          <option value="other" className={optionClass}>Other</option>
                        </select>
                        <ChevronDown
                          className={`w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                            isDarkMode ? 'text-[#C5A880]/80' : 'text-zinc-500'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Tell us all about you and your wedding plans! */}
                  <div>
                    <label className={labelClass}>
                      Tell us all about you and your wedding plans!
                    </label>
                    <textarea
                      name="weddingDetails"
                      rows={5}
                      value={formData.weddingDetails}
                      onChange={handleChange}
                      placeholder="Share your story, your venue vision, and what moments matter most to you..."
                      className={`${inputClass} resize-none leading-relaxed`}
                    />
                  </div>

                  {/* Champagne-gold Submit Button */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <span
                      className={`text-xs font-sans ${
                        isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      Fields marked with <span className="text-[#C5A880]">*</span> are required.
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-3.5 rounded-full bg-[#C5A880] hover:bg-[#D4B48F] text-[#060709] font-mono text-xs uppercase tracking-[0.22em] font-semibold shadow-[0_12px_30px_rgba(197,168,128,0.28)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer disabled:opacity-50"
                    >
                      <span>{isSubmitting ? 'Sending...' : 'Send Inquiry'}</span>
                      {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

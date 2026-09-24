import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeConfig, AlbumFolder, PhotoItem } from '../types';
import { Calendar as CalendarIcon, CheckCircle2, ArrowRight, ChevronDown } from 'lucide-react';
import { DEFAULT_ALBUM_FOLDERS } from '../data';

interface ContactPageProps {
  config: ThemeConfig;
  onNavigate?: (page: string) => void;
  folders?: AlbumFolder[];
  photos?: PhotoItem[];
}

export default function ContactPage({ config, onNavigate, folders }: ContactPageProps) {
  const isDarkMode = config.themeMode === 'dark';

  // Portfolio image selection: take the first featured album cover image
  const portfolioImage = folders?.[0]?.coverImage || DEFAULT_ALBUM_FOLDERS[0]?.coverImage || '/images/angelica-alexis/0002.jpg';
  const portfolioTitle = folders?.[0]?.name || DEFAULT_ALBUM_FOLDERS[0]?.name || 'Angelica and Alexis';
  const portfolioSubtitle = folders?.[0]?.subtitle || DEFAULT_ALBUM_FOLDERS[0]?.subtitle || 'Casa Loma & The Glass Solarium';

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

  const studioName = config.studioName || 'The Knot Collective';

  // Styles adhering to requested theme support
  const pageBgClass = isDarkMode ? 'bg-[#000000] text-white' : 'bg-[#F7F6F2] text-zinc-900';
  const labelClass = `block text-xs sm:text-sm font-semibold tracking-wide mb-1.5 ${
    isDarkMode ? 'text-zinc-100' : 'text-zinc-800'
  }`;
  const inputClass = `w-full px-3.5 py-3 rounded-md text-sm font-sans transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C5A880] focus:border-transparent ${
    isDarkMode
      ? 'bg-white text-zinc-950 placeholder-zinc-400 border border-zinc-200'
      : 'bg-white text-zinc-900 placeholder-zinc-400 border border-zinc-300 shadow-sm'
  }`;

  return (
    <div className={`min-h-screen pt-28 sm:pt-32 pb-24 transition-colors duration-500 ${pageBgClass}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Top Editorial Breadcrumb / Header with Portfolio Hero Showcase */}
        <div className="mb-12 md:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-white/10">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-[0.65rem] font-mono tracking-[0.35em] text-[#C5A880] uppercase font-semibold block">
                COMMISSIONS & INQUIRIES
              </span>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-light tracking-tight uppercase leading-tight">
                LET&apos;S CREATE <span className="italic font-serif text-[#C5A880]">MAGIC</span>
              </h1>
              <p className={`text-xs sm:text-sm font-sans tracking-wide max-w-xl ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                We accept a limited number of commissions each season to ensure unparalleled personal attention and bespoke editorial storytelling for each celebration.
              </p>
            </div>

            {/* Featured Portfolio Image Banner */}
            <div className="lg:col-span-5">
              <div 
                onClick={() => onNavigate && onNavigate('portfolio')}
                className="group relative h-48 sm:h-56 rounded-2xl overflow-hidden cursor-pointer border border-white/10 shadow-2xl transition-transform duration-500 hover:scale-[1.01]"
              >
                <img
                  src={portfolioImage}
                  alt={portfolioTitle}
                  className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                  <div>
                    <span className="text-[0.6rem] font-mono tracking-widest text-[#C5A880] uppercase block">
                      FEATURED FROM PORTFOLIO
                    </span>
                    <h4 className="text-base sm:text-lg font-serif font-light text-white tracking-wide">
                      {portfolioTitle}
                    </h4>
                    <p className="text-[0.7rem] text-zinc-300 font-sans tracking-wide">
                      {portfolioSubtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[0.62rem] font-mono uppercase tracking-wider text-[#C5A880] group-hover:underline">
                    <span>View</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content: Exact 2-Column Split Matching the Reference Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Stackable Discounts & Why Book Studio */}
          <div className="lg:col-span-5 space-y-12 lg:pr-4">
            
            {/* 1. STACKABLE DISCOUNTS */}
            <div className="space-y-6">
              <h2 className={`text-2xl sm:text-3xl font-sans font-bold tracking-tight uppercase ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>
                STACKABLE<br />DISCOUNTS
              </h2>

              <ul className={`space-y-3.5 text-sm sm:text-base font-sans tracking-wide ${isDarkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    Save £1000 when you book a <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>photo & cinema bundle</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>Discount for payment in full</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Winter</strong> wedding discount
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Weekday</strong> wedding discount
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Blue light</strong> discount
                  </span>
                </li>
              </ul>
            </div>

            {/* 2. WHY BOOK STUDIO */}
            <div className="space-y-6">
              <h2 className={`text-2xl sm:text-3xl font-sans font-bold tracking-tight uppercase ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>
                WHY BOOK<br />{studioName.toUpperCase()}?
              </h2>

              <ul className={`space-y-3.5 text-sm sm:text-base font-sans tracking-wide ${isDarkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Full coverage</strong> – no time limit on your wedding
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    Hybrid co-working <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>photo & cinema team</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Drone</strong> included (weather permitted)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    Experience in <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>multi-cultural</strong> weddings
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Netflix style</strong> film delivery
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>HR digital photo gallery delivery</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    We offer cinematic <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>engagement sessions</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A880] text-lg leading-none mt-0.5">•</span>
                  <span>
                    Luxury A La Carte menu for <strong className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>albums & prints</strong>
                  </span>
                </li>
              </ul>
            </div>

          </div>

          {/* RIGHT COLUMN: The High-Conversion Form Matching Reference Exactly */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {formSubmitted ? (
                /* Success Message */
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className={`p-10 sm:p-14 rounded-2xl border text-center space-y-6 ${
                    isDarkMode ? 'bg-[#0D0E12] border-white/10' : 'bg-white border-zinc-200 shadow-xl'
                  }`}
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#C5A880]/20 text-[#C5A880] flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-serif font-light uppercase tracking-wide">
                      Inquiry Received
                    </h3>
                    <p className={`text-xs sm:text-sm max-w-md mx-auto leading-relaxed ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                      Thank you for sharing your date with us, {formData.partnerOneFirst || 'friend'}! We check availability immediately and will respond within 24 hours with custom pricing and brochure details.
                    </p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-6 py-3 rounded-lg border border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880]/10 text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate('portfolio')}
                        className="px-6 py-3 rounded-lg bg-[#C5A880] hover:bg-[#B3966E] text-zinc-950 text-xs font-mono uppercase tracking-widest font-semibold transition-colors cursor-pointer"
                      >
                        Explore Full Portfolio
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                /* The Contact Form */
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {/* Partner One First Name */}
                  <div>
                    <label className={labelClass}>
                      Partner One first name:<span className="text-red-500 font-bold ml-0.5">*</span>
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

                  {/* Partner One Last Name */}
                  <div>
                    <label className={labelClass}>
                      Partner One last name:<span className="text-red-500 font-bold ml-0.5">*</span>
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

                  {/* Partner Two First Name */}
                  <div>
                    <label className={labelClass}>
                      Partner Two first name:
                    </label>
                    <input
                      type="text"
                      name="partnerTwoFirst"
                      value={formData.partnerTwoFirst}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className={labelClass}>
                      Email address<span className="text-red-500 font-bold ml-0.5">*</span>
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

                  {/* Phone Number */}
                  <div>
                    <label className={labelClass}>
                      Phone number:<span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="We will only text you if you incorrectly input your email"
                      className={inputClass}
                    />
                  </div>

                  {/* When is your wedding? */}
                  <div>
                    <label className={labelClass}>
                      When is your wedding?<span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        name="weddingDate"
                        required
                        value={formData.weddingDate}
                        onChange={handleChange}
                        className={`${inputClass} pr-10 appearance-none`}
                        placeholder="Select date"
                      />
                      <CalendarIcon className="w-4 h-4 text-zinc-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Where are you getting married? */}
                  <div>
                    <label className={labelClass}>
                      Where are you getting married?
                    </label>
                    <input
                      type="text"
                      name="weddingLocation"
                      value={formData.weddingLocation}
                      onChange={handleChange}
                      placeholder="Country & venue"
                      className={inputClass}
                    />
                  </div>

                  {/* What service are you interested in? */}
                  <div>
                    <label className={labelClass}>
                      What service are you interested in?
                    </label>
                    <div className="relative">
                      <select
                        name="serviceInterest"
                        value={formData.serviceInterest}
                        onChange={handleChange}
                        className={`${inputClass} pr-10 appearance-none cursor-pointer`}
                      >
                        <option value="">Select</option>
                        <option value="photo-cinema-bundle">Photo & Cinema Bundle (Save £1000)</option>
                        <option value="photography-only">Photography Only</option>
                        <option value="cinema-only">Cinema Only</option>
                        <option value="elopement">Elopement & Intimate Union</option>
                        <option value="engagement">Engagement Session</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-zinc-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* How did you find us? */}
                  <div>
                    <label className={labelClass}>
                      How did you find us?<span className="text-red-500 font-bold ml-0.5">*</span>
                    </label>
                    <div className="relative">
                      <select
                        name="referralSource"
                        required
                        value={formData.referralSource}
                        onChange={handleChange}
                        className={`${inputClass} pr-10 appearance-none cursor-pointer`}
                      >
                        <option value="">Select</option>
                        <option value="instagram">Instagram (@theknotcollective.uk)</option>
                        <option value="google">Google Search</option>
                        <option value="friend">Word of Mouth / Friend Referral</option>
                        <option value="venue">Wedding Venue / Vendor Recommendation</option>
                        <option value="tiktok">TikTok / Social Media</option>
                        <option value="other">Other</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-zinc-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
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

                  {/* Submit Button (Aligned to the bottom right matching image) */}
                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3 bg-[#71717A] hover:bg-[#C5A880] text-white font-medium text-sm rounded-lg transition-colors duration-300 shadow-md cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? 'Sending...' : 'Submit'}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}

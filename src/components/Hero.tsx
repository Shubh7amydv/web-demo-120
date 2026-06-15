import React, { useState, useEffect } from 'react';
import { Play, Shield, CalendarDays, Zap, Pin, ChevronRight } from 'lucide-react';

interface HeroProps {
  onCtasClick: () => void;
  onPlayVideo: () => void;
  onPageChange?: (id: string) => void;
}

interface Slide {
  id: number;
  tags: string[];
  eyebrow: string;
  title: React.ReactNode;
  subtext: string;
  image: string;
}

export default function Hero({ onCtasClick, onPlayVideo, onPageChange }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides: Slide[] = [
    {
      id: 0,
      tags: ['ERP Suite', 'Bilingual Portal', 'CBSE/ICSE Compatible'],
      eyebrow: 'INTEGRATED INDIAN ERP LEADERSHIP',
      title: <>Smarter School Management,<br />Built for <span className="text-[#1563c7] font-bold italic">India</span></>,
      subtext: 'The ultimate secure platform matching Indian school boards. Powering automated fee collections, real-time bus tracking, and biometric attendance on a single high-speed cloud ledger.',
      image: 'https://images.unsplash.com/photo-1595853035070-59a39fe84de3?w=800'
    },
    {
      id: 1,
      tags: ['Immersive Portals', 'Speed Optimized', 'Dynamic Gallery'],
      eyebrow: 'PROFESSIONAL SCHOOL WEBSITES',
      title: <>Custom School Websites<br />That Inspire <span className="text-[#1563c7] font-bold italic">Parents</span></>,
      subtext: 'Stand out from competitors with stunning, high-speed agency-designed websites. Built-in interactive admissions portals, events catalogs, and parent communication arrays.',
      image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800'
    },
    {
      id: 2,
      tags: ['Teacher Apps', 'Live Alerts', 'WhatsApp API'],
      eyebrow: 'BILINGUAL COMMUNICATION HUB',
      title: <>Empowering Parents & Teachers<br />in <span className="text-[#1563c7] font-bold italic">Real-Time</span></>,
      subtext: 'Bring absolute transparency to school operations. Instant homework notices, results, biometric check-in alerts, and direct WhatsApp invoice delivery made fluid.',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-68px)] flex items-center py-12 md:py-16 lg:py-20 px-6 lg:px-[56px] overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #fff1f1 0%, #ffffff 60%, #fafafa 100%)',
        backgroundImage: 'radial-gradient(rgba(230,48,48,0.05) 1px, transparent 1px)',
        backgroundSize: '32px 32px'
      }}
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        
        {/* Left Column: Text & Navigation Controls (55% / 7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 select-none" id="hero-text-panel">
          
          {/* Trust Pill Badge */}
          <div 
            className="flex items-center gap-2 bg-brand-red/8 border border-brand-red/20 rounded-full px-4 py-1.5 transition-transform hover:scale-102"
            id="trust-pill"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
            </span>
            <span className="font-sans font-semibold text-[12px] text-brand-red">
              Trusted by 500+ Schools Across India
            </span>
          </div>

          {/* Slide Tag Pills */}
          <div className="flex flex-wrap gap-2 animate-fade-in" id="slide-tag-pills">
            {slides[activeSlide].tags.map((tag, idx) => (
              <span 
                key={idx} 
                className="bg-brand-alt-gray/10 text-gray-500 font-sans font-medium text-[11px] px-3 py-1 bg-gray-100 border border-gray-200/50 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Eyebrow Label */}
          <p className="font-sans font-semibold text-[10px] tracking-[3px] uppercase text-[#D90707] opacity-90 mt-2">
            {slides[activeSlide].eyebrow}
          </p>

          {/* Headline Heading */}
          <h1 className="font-display font-bold text-[36px] sm:text-[50px] lg:text-[58px] leading-[1.08] text-[#1a2a4a] tracking-[-0.6px]">
            {slides[activeSlide].title}
          </h1>

          {/* Subtext Paragraph */}
          <p className="font-sans font-normal text-[15px] sm:text-[17px] leading-[1.85] text-gray-600 max-w-xl">
            {slides[activeSlide].subtext}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-4 w-full sm:w-auto" id="hero-button-group">
            <button
              onClick={onCtasClick}
              className="bg-brand-red text-white font-sans font-bold text-[15px] px-8 py-3.5 rounded-lg transition-all duration-200 hover:bg-brand-red-hover hover:-translate-y-0.5 shadow-lg shadow-brand-red/10 hover:shadow-brand-red/25 hover:shadow-xl w-full sm:w-auto text-center"
            >
              Start Free Trial
            </button>
            <button
              onClick={() => {
                if (onPageChange) {
                  onPageChange('erp-system');
                }
                setTimeout(() => {
                  const target = document.getElementById('sandbox');
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 100);
              }}
              className="border-[1.5px] border-brand-red text-brand-red font-sans font-bold text-[15px] px-8 py-3.5 rounded-lg transition-all duration-200 hover:bg-brand-red-light hover:-translate-y-0.5 w-full sm:w-auto text-center"
            >
              Live Sandbox
            </button>
            
            {/* Interactive Video Play Button */}
            <button
              onClick={onPlayVideo}
              className="flex items-center gap-2.5 bg-brand-red/8 border border-brand-red/20 hover:border-brand-red/30 px-5 py-3 rounded-lg group transition-all shrink-0 w-full sm:w-auto justify-center"
              id="hero-play-interactive"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-red text-white transition-all group-hover:scale-110">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </span>
              <span className="font-sans font-semibold text-[13px] text-brand-red">
                Watch 3-Min Film
              </span>
            </button>
          </div>

          {/* Slide Progress Dots Controls */}
          <div className="flex items-center gap-2 mt-8" id="carousel-indicator-dots">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setActiveSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeSlide === index ? 'w-6 bg-brand-red' : 'w-2.5 bg-gray-200 hover:bg-gray-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

        </div>

        {/* Right Column: Real School Images Carousel Stack (45% / 5 cols) */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0" id="hero-image-visualizer">
          
          {/* Main Image Frame with Border Accent */}
          <div 
            className="relative bg-white rounded-[24px] border-2 border-brand-red/15 overflow-hidden transition-all duration-500 transform hover:scale-[1.01]"
            style={{ 
              boxShadow: '0 32px 80px rgba(230,48,48,0.12)' 
            }}
            id="hero-main-carousel-card"
          >
            {/* Image container transition */}
            <div className="relative w-full h-[380px] overflow-hidden">
              <img
                src={slides[activeSlide].image}
                alt="Gridaan School Administration and Classrooms in Action"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-700 ease-out scale-102 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Active Thumbnail Strip Strip Below */}
          <div className="flex gap-3 mt-4" id="thumbnail-gallery-strip">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setActiveSlide(idx)}
                className={`relative flex-1 rounded-xl h-[72px] overflow-hidden border-2 transition-all p-0 focus:outline-none ${
                  activeSlide === idx 
                    ? 'border-brand-red opacity-100 scale-98 shadow-sm' 
                    : 'border-transparent opacity-60 hover:opacity-90'
                }`}
              >
                <img
                  src={slide.image}
                  className="w-full h-full object-cover"
                  alt="Minimalist Preview Thumbnail"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>

          {/* Absolute Floaters badging & items */}
          {/* Badge 1 (Top right) with uptime */}
          <div 
            className="absolute -top-4 -right-2 md:-right-6 bg-white border border-gray-100/80 rounded-xl px-4 py-2.5 flex items-center gap-2 shadow-xl animate-bounce-slow"
            style={{ animationDuration: '6s' }}
          >
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-50 text-emerald-500">
              <Zap className="w-4 h-4 fill-current" />
            </div>
            <div>
              <p className="font-display font-black text-[#1a1a1a] text-[13px] leading-none">99.9%</p>
              <p className="font-sans font-medium text-[10px] text-gray-500 mt-0.5">Cloud Uptime</p>
            </div>
          </div>

          {/* Badge 2 (Bottom left) school scaling */}
          <div 
            className="absolute bottom-20 -left-2 md:-left-8 bg-white border border-gray-100/80 rounded-xl px-4 py-2.5 flex items-center gap-2 shadow-xl animate-bounce-slow"
            style={{ animationDuration: '5s' }}
          >
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-brand-red/5 text-brand-red">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <p className="font-display font-black text-[#1a1a1a] text-[13px] leading-none">500+ Schools</p>
              <p className="font-sans font-medium text-[10px] text-gray-500 mt-0.5">Active Across India</p>
            </div>
          </div>

          {/* Badge 3 (Left mid) ISO certified secure */}
          <div 
            className="absolute top-1/2 -translate-y-12 -left-6 bg-white border border-gray-100/80 rounded-lg p-2 flex items-center gap-1.5 shadow-md hidden sm:flex"
            id="badge-iso"
          >
            <Pin className="w-3.5 h-3.5 text-brand-orange" />
            <span className="font-mono text-[9px] font-bold text-gray-600 uppercase tracking-wider">
              🔒 ISO 27001 Certified
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}

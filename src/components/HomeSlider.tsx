import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Package, TrendingUp, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    title: 'Enterprise-Grade Logistics, Now Accessible to All',
    description: 'Experience seamless shipping with our unified API, real-time tracking, and automated carrier routing.',
    ctaText: 'Explore API Docs',
    ctaLink: '/services/transport-one',
    icon: <ShieldCheck className="w-12 h-12 text-blue-400 mb-4" />,
    bgClass: 'from-slate-900 to-slate-800',
    pattern: 'https://www.transparenttextures.com/patterns/cubes.png',
  },
  {
    id: 2,
    title: 'Grow Your E-Commerce Brand Exponentially',
    description: 'We handle the warehousing and fulfillment so you can focus on building your brand and marketing.',
    ctaText: 'D2C Solutions',
    ctaLink: '/solutions/d2c-brands',
    icon: <TrendingUp className="w-12 h-12 text-emerald-400 mb-4" />,
    bgClass: 'from-emerald-900 to-slate-900',
    pattern: 'https://www.transparenttextures.com/patterns/carbon-fibre.png',
  },
  {
    id: 3,
    title: 'Guaranteed 24-Hour Express Parcel Delivery',
    description: 'Need it there tomorrow? Our dedicated express network ensures your critical packages never miss a deadline.',
    ctaText: 'Ship Express',
    ctaLink: '/services/express-parcel',
    icon: <Package className="w-12 h-12 text-amber-400 mb-4" />,
    bgClass: 'from-amber-900 to-slate-900',
    pattern: 'https://www.transparenttextures.com/patterns/black-scales.png',
  }
];

export default function HomeSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="lg:col-span-12 relative rounded-3xl overflow-hidden shadow-2xl mb-2 bg-slate-900 group h-[400px] md:h-[450px]">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgClass}`}></div>
          <div 
            className="absolute inset-0 opacity-20"
            style={{ backgroundImage: `url('${slide.pattern}')` }}
          ></div>
          
          {/* Content */}
          <div className="relative z-20 h-full flex flex-col justify-center px-8 md:px-16 text-white max-w-3xl">
            {slide.icon}
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-3">
              {slide.title}
            </h2>
            <p className="text-sm md:text-lg text-slate-300 mb-6 max-w-xl leading-relaxed">
              {slide.description}
            </p>
            <div>
              <Link 
                to={slide.ctaLink} 
                className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-sm"
              >
                {slide.ctaText} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity border border-white/10"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity border border-white/10"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full h-2 ${
              index === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

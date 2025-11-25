import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import VideoBackground from "./ui/VideoBackground";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      video: "/lovable-uploads/video-banner.mp4",
      image: "/lovable-uploads/hero4.jpg",
      title: "Smart Waste. Smarter Future.",
      subtitle: "Revolutionary waste management solutions transforming cities worldwide",
      cta: "Book Pickup"
    },
    {
      video: null, // Will use image as fallback
      image: "/lovable-uploads/hero5.jpg",
      title: "Clean Cities, Cleaner Future",
      subtitle: "Join thousands making the world greener through smart recycling",
      cta: "Learn More"
    },
    {
      video: null, // Will use image as fallback
      image: "/lovable-uploads/hero-1.jpg",
      title: "Track Your Impact",
      subtitle: "Real-time tracking and climate reports for all pickups",
      cta: "Get Started"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <VideoBackground
            videoSrc={slides[currentSlide].video}
            fallbackImage={slides[currentSlide].image}
            overlay={false}
            controls={false}
            autoPlay={true}
            loop={true}
            muted={true}
            className="w-full h-full"
          >
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-recycle-green/80 via-recycle-green/60 to-transparent" />
          </VideoBackground>
        </motion.div>
      </AnimatePresence>

      {/* Moving Lorry Animation */}
      <motion.div
        className="absolute bottom-20 left-0 z-20 pointer-events-none"
        animate={{
          x: ["-100px", "100vw"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 5
        }}
      >
        <div className="relative">
          {/* Lorry SVG */}
          <svg width="60" height="36" viewBox="0 0 60 36" className="text-white drop-shadow-lg">
            {/* Main truck body */}
            <rect x="0" y="12" width="36" height="18" rx="3" fill="currentColor" opacity="0.9"/>
            {/* Cab */}
            <rect x="30" y="6" width="24" height="24" rx="3" fill="currentColor" opacity="0.9"/>
            {/* Front wheels */}
            <circle cx="12" cy="30" r="4" fill="#f59e0b"/>
            <circle cx="12" cy="30" r="2" fill="#374151"/>
            {/* Back wheels */}
            <circle cx="42" cy="30" r="4" fill="#f59e0b"/>
            <circle cx="42" cy="30" r="2" fill="#374151"/>
            {/* Windows */}
            <rect x="3" y="15" width="9" height="9" rx="1.5" fill="#e5e7eb" opacity="0.8"/>
            <rect x="15" y="15" width="9" height="9" rx="1.5" fill="#e5e7eb" opacity="0.8"/>
            {/* Cab window */}
            <rect x="32" y="8" width="8" height="8" rx="1" fill="#e5e7eb" opacity="0.8"/>
            <rect x="42" y="8" width="8" height="8" rx="1" fill="#e5e7eb" opacity="0.8"/>
            {/* Headlights */}
            <circle cx="54" cy="15" r="2" fill="#fef3c7" opacity="0.9"/>
            <circle cx="54" cy="21" r="2" fill="#fef3c7" opacity="0.9"/>
            {/* Recycle symbol on side */}
            <g transform="translate(18, 18) scale(0.8)">
              <path d="M12 2L13.09 8.26L22 12L13.09 15.74L12 22L10.91 15.74L2 12L10.91 8.26L12 2Z" fill="#10b981" opacity="0.8"/>
            </g>
          </svg>
          
          {/* Exhaust smoke */}
          <motion.div
            className="absolute -left-3 top-2"
            animate={{ 
              opacity: [0.2, 0.6, 0.2], 
              scale: [0.5, 1, 1.5],
              x: [-5, -10, -15]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              ease: "easeOut"
            }}
          >
            <div className="w-3 h-3 bg-gray-200 rounded-full opacity-40"></div>
          </motion.div>
          
          {/* Road dust */}
          <motion.div
            className="absolute -bottom-2 left-8"
            animate={{ 
              opacity: [0.1, 0.3, 0.1], 
              scale: [0.8, 1.2, 0.8],
              x: [-2, -8, -12]
            }}
            transition={{ 
              duration: 0.8, 
              repeat: Infinity,
              ease: "easeOut"
            }}
          >
            <div className="w-4 h-2 bg-gray-300 rounded-full opacity-30"></div>
          </motion.div>
        </div>
      </motion.div>

      {/* Big Stationary Lorry - Top Right */}
      <motion.div
        className="absolute top-20 right-5 z-10 pointer-events-none hidden lg:block"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <motion.div
          className="relative"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Really Big Lorry SVG */}
          <svg width="280" height="168" viewBox="0 0 280 168" className="text-white drop-shadow-2xl">
            {/* Main truck body */}
            <rect x="0" y="56" width="168" height="84" rx="9" fill="currentColor" opacity="0.95"/>
            {/* Cab */}
            <rect x="140" y="28" width="112" height="112" rx="9" fill="currentColor" opacity="0.95"/>
            
            {/* Front wheels with spinning animation */}
            <g>
              <motion.circle 
                cx="56" cy="140" r="18" fill="#f59e0b"
                animate={{ rotate: 360 }}
                transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
              />
              <circle cx="56" cy="140" r="9" fill="#374151"/>
              <motion.circle 
                cx="56" cy="140" r="4" fill="#9ca3af"
                animate={{ rotate: -360 }}
                transition={{ duration: 0.3, repeat: Infinity, ease: "linear" }}
              />
            </g>
            
            {/* Back wheels with spinning animation */}
            <g>
              <motion.circle 
                cx="196" cy="140" r="18" fill="#f59e0b"
                animate={{ rotate: 360 }}
                transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
              />
              <circle cx="196" cy="140" r="9" fill="#374151"/>
              <motion.circle 
                cx="196" cy="140" r="4" fill="#9ca3af"
                animate={{ rotate: -360 }}
                transition={{ duration: 0.3, repeat: Infinity, ease: "linear" }}
              />
            </g>
            
            {/* Windows */}
            <rect x="14" y="70" width="42" height="42" rx="6" fill="#e5e7eb" opacity="0.9"/>
            <rect x="70" y="70" width="42" height="42" rx="6" fill="#e5e7eb" opacity="0.9"/>
            {/* Cab windows */}
            <rect x="149" y="37" width="37" height="37" rx="4" fill="#e5e7eb" opacity="0.9"/>
            <rect x="196" y="37" width="37" height="37" rx="4" fill="#e5e7eb" opacity="0.9"/>
            
            {/* Headlights with blinking effect */}
            <motion.circle 
              cx="252" cy="70" r="9" fill="#fef3c7"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.circle 
              cx="252" cy="98" r="9" fill="#fef3c7"
              animate={{ opacity: [1, 0.7, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            {/* Recycle symbols on side */}
            <g transform="translate(84, 84) scale(2.5)">
              <path d="M12 2L13.09 8.26L22 12L13.09 15.74L12 22L10.91 15.74L2 12L10.91 8.26L12 2Z" fill="#10b981" opacity="0.9"/>
            </g>
            
            {/* Company branding */}
            <rect x="18" y="93" width="93" height="18" rx="3" fill="#10b981" opacity="0.8"/>
            <text x="65" y="106" textAnchor="middle" fontSize="12" fill="white" fontWeight="bold">WASTE2WEALTH</text>
          </svg>
          
          {/* Multiple exhaust smoke puffs */}
          <motion.div
            className="absolute -left-12 top-9"
            animate={{ 
              opacity: [0.3, 0.8, 0.3], 
              scale: [1, 2, 3],
              x: [-15, -30, -45]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeOut"
            }}
          >
            <div className="w-9 h-9 bg-gray-200 rounded-full opacity-50"></div>
          </motion.div>
          
          <motion.div
            className="absolute -left-9 top-6"
            animate={{ 
              opacity: [0.2, 0.7, 0.2], 
              scale: [0.8, 1.8, 2.5],
              x: [-12, -25, -40]
            }}
            transition={{ 
              duration: 2.5, 
              repeat: Infinity,
              ease: "easeOut",
              delay: 0.5
            }}
          >
            <div className="w-8 h-8 bg-gray-300 rounded-full opacity-40"></div>
          </motion.div>
          
          {/* Road vibration dust */}
          <motion.div
            className="absolute -bottom-4 left-32"
            animate={{ 
              opacity: [0.2, 0.5, 0.2], 
              scale: [1, 2, 1.5],
              x: [-8, -25, -40]
            }}
            transition={{ 
              duration: 1, 
              repeat: Infinity,
              ease: "easeOut"
            }}
          >
            <div className="w-12 h-6 bg-gray-300 rounded-full opacity-30"></div>
          </motion.div>
          
          {/* Engine vibration effect */}
          <motion.div
            className="absolute top-0 left-0 w-full h-full"
            animate={{ 
              x: [0, 1, -1, 0],
              y: [0, -0.5, 0.5, 0]
            }}
            transition={{ 
              duration: 0.1, 
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </motion.div>
      </motion.div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <motion.h1 
                  className="hero-text mb-6"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  {slides[currentSlide].title}
                </motion.h1>
                
                <motion.p 
                  className="text-xl md:text-2xl text-green-100 mb-8 leading-relaxed"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  {slides[currentSlide].subtitle}
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Link
                    to="/services"
                    className="btn-accent inline-flex items-center space-x-2 group bg-transparent border-2 border-white text-white hover:bg-white hover:text-recycle-green"
                  >
                    <span>{slides[currentSlide].cta}</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  
                  <Link
                    to="/contact"
                    className="btn-primary inline-flex items-center justify-center bg-transparent border-2 border-recycle-goldfish text-recycle-goldfish hover:bg-recycle-goldfish hover:text-white"
                  >
                    Learn More
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
        {/* Slide Indicators */}
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? "bg-recycle-goldfish scale-125" 
                  : "bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Arrow Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200 backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200 backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-px h-8 bg-white/50"></div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
import HeroSection from "../components/HeroSection";
import VideoIntroSection from "../components/sections/VideoIntroSection";
import HowItWorksSection from "../components/sections/HowItWorksSection";
import WhyRecycleSmartSection from "../components/sections/WhyRecycleSmartSection";
import QuickStatsSection from "../components/sections/QuickStatsSection";
import AnimatedStatsSection from "../components/sections/AnimatedStatsSection";
import CallToActionSection from "../components/sections/CallToActionSection";
import AboutRecycleSmartSection from "../components/sections/AboutRecycleSmartSection";
import TruckAnimationSection from "../components/sections/TruckAnimationSection";
import EnvironmentalImpactSection from "../components/sections/EnvironmentalImpactSection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import { motion } from "framer-motion";

const Index = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div id="hero">
        <TruckAnimationSection />
      </div>
      
      <div id="video-intro">
        <VideoIntroSection />
      </div>
      
      <div id="about-recyclesmere">
        <AboutRecycleSmartSection />
      </div>
      
      <div id="how-it-works">
        <HowItWorksSection />
      </div>
      
      <div id="hero-backup">
        <HeroSection />
      </div>
      
      <div id="why-recyclesmere">
        <WhyRecycleSmartSection />
      </div>
      
      <div id="environmental-impact">
        <EnvironmentalImpactSection />
      </div>
      
      <div id="testimonials">
        <TestimonialsSection />
      </div>
      
      <div id="stats">
        <QuickStatsSection />
      </div>
      
      <div id="animated-stats">
        <AnimatedStatsSection />
      </div>
      
      <div id="cta">
        <CallToActionSection />
      </div>
    </motion.div>
  );
};

export default Index;

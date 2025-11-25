import { motion } from "framer-motion";
import VideoBackground from "./VideoBackground";
import EnhancedButton from "./EnhancedButton";

const VideoHeroSection = ({
  videoSrc,
  fallbackImage,
  title,
  subtitle,
  description,
  primaryCTA,
  secondaryCTA,
  height = "h-[80vh]",
  textAlign = "center",
  overlayOpacity = 0.5,
  showControls = false,
  textColor = "white",
  children
}) => {
  return (
    <section className={`relative ${height} overflow-hidden flex items-center justify-center`}>
      <VideoBackground
        videoSrc={videoSrc}
        fallbackImage={fallbackImage}
        overlay={true}
        overlayOpacity={overlayOpacity}
        overlayColor={textColor === "black" ? "white" : "black"}
        controls={showControls}
        autoPlay={true}
        loop={true}
        muted={true}
        className="absolute inset-0"
      />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className={`${textColor === 'white' ? 'text-white' : textColor === 'black' ? 'text-black' : `text-${textColor}`} ${textAlign === 'center' ? 'text-center' : textAlign === 'left' ? 'text-left' : 'text-right'}`}
        >
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            {title}
          </motion.h1>
          
          {/* Subtitle */}
          {subtitle && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className={`text-2xl md:text-3xl font-light mb-8 ${textColor === 'white' ? 'text-white/90' : textColor === 'black' ? 'text-black/90' : `text-${textColor}/90`}`}
            >
              {subtitle}
            </motion.div>
          )}
          
          {/* Description */}
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className={`text-xl md:text-2xl font-light mb-12 ${textColor === 'white' ? 'text-white/80' : textColor === 'black' ? 'text-black/80' : `text-${textColor}/80`} leading-relaxed max-w-4xl mx-auto`}
            >
              {description}
            </motion.p>
          )}
          
          {/* CTA Buttons */}
          {(primaryCTA || secondaryCTA) && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className={`flex flex-col sm:flex-row gap-6 ${textAlign === 'center' ? 'justify-center' : textAlign === 'left' ? 'justify-start' : 'justify-end'} items-center`}
            >
              {primaryCTA && (
                <EnhancedButton
                  variant="primary"
                  size="lg"
                  onClick={primaryCTA.onClick}
                  className={primaryCTA.className || "bg-white text-recycle-green hover:bg-white/90 hover:text-recycle-dark-green"}
                >
                  {primaryCTA.text}
                </EnhancedButton>
              )}
              
              {secondaryCTA && (
                <EnhancedButton
                  variant="outline"
                  size="lg"
                  onClick={secondaryCTA.onClick}
                  className={secondaryCTA.className || "border-2 border-white/50 text-white hover:bg-white/10 backdrop-blur-sm"}
                >
                  {secondaryCTA.text}
                </EnhancedButton>
              )}
            </motion.div>
          )}
          
          {/* Custom Children */}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>
      
      {/* Animated Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating Orbs */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 bg-white/20 rounded-full blur-sm"
            style={{
              left: `${10 + i * 25}%`,
              top: `${20 + i * 20}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
          />
        ))}
        
        {/* Drifting Lines */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`line-${i}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
            style={{
              width: `${200 + i * 100}px`,
              top: `${30 + i * 30}%`,
              left: `-${100 + i * 50}px`,
            }}
            animate={{
              x: [0, window.innerWidth + 200],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear",
            }}
          />
        ))}
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default VideoHeroSection;

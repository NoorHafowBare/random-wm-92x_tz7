import { motion } from "framer-motion";
import { useState } from "react";

const InteractiveCard = ({ 
  children, 
  className = "",
  hoverEffect = "lift",
  glowColor = "recycle-green",
  onClick,
  ...props 
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const hoverEffects = {
    lift: {
      scale: 1.03,
      y: -8,
      rotateX: 5,
      rotateY: 5,
    },
    glow: {
      scale: 1.02,
      boxShadow: `0 0 30px rgba(34, 197, 94, 0.3)`,
    },
    tilt: {
      scale: 1.02,
      rotateZ: 2,
    },
    float: {
      y: -12,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      className={`
        relative bg-white rounded-2xl shadow-lg cursor-pointer
        transform-gpu perspective-1000
        ${className}
      `}
      whileHover={hoverEffects[hoverEffect]}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      style={{
        transformStyle: "preserve-3d",
      }}
      {...props}
    >
      {/* Spotlight Effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 pointer-events-none"
        animate={{
          opacity: isHovered ? 0.1 : 0,
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(34, 197, 94, 0.3) 0%, transparent 70%)`
        }}
        transition={{ duration: 0.2 }}
      />
      
      {/* Border Glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl border-2 border-transparent"
        animate={{
          borderColor: isHovered ? `rgba(34, 197, 94, 0.3)` : "transparent"
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
        {isHovered && [...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-recycle-green/30 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              y: [0, -30, -60]
            }}
            transition={{
              duration: 2,
              delay: i * 0.2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default InteractiveCard;

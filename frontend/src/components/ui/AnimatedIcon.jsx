import { motion } from "framer-motion";

const AnimatedIcon = ({ 
  icon: Icon, 
  size = "md", 
  color = "recycle-green",
  animation = "bounce",
  trigger = "hover",
  className = "",
  ...props 
}) => {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-6 h-6", 
    lg: "w-8 h-8",
    xl: "w-12 h-12",
    "2xl": "w-16 h-16"
  };

  const colors = {
    "recycle-green": "text-recycle-green",
    "recycle-goldfish": "text-recycle-goldfish",
    "recycle-dark-green": "text-recycle-dark-green",
    white: "text-white",
    black: "text-black"
  };

  const animations = {
    bounce: {
      y: [0, -8, 0],
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    },
    spin: {
      rotate: 360,
      transition: {
        duration: 0.8,
        ease: "easeInOut"
      }
    },
    pulse: {
      scale: [1, 1.2, 1],
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    },
    shake: {
      x: [0, -5, 5, -5, 5, 0],
      transition: {
        duration: 0.5
      }
    },
    wiggle: {
      rotate: [0, -10, 10, -10, 10, 0],
      transition: {
        duration: 0.6
      }
    },
    float: {
      y: [0, -6, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    glow: {
      filter: [
        "drop-shadow(0 0 0px rgba(34, 197, 94, 0))",
        "drop-shadow(0 0 8px rgba(34, 197, 94, 0.8))",
        "drop-shadow(0 0 0px rgba(34, 197, 94, 0))"
      ],
      transition: {
        duration: 1,
        ease: "easeInOut"
      }
    }
  };

  const hoverVariants = {
    initial: {},
    hover: animations[animation]
  };

  const autoVariants = {
    animate: animations[animation]
  };

  return (
    <motion.div
      className={`inline-block ${className}`}
      variants={trigger === "hover" ? hoverVariants : {}}
      initial="initial"
      whileHover={trigger === "hover" ? "hover" : {}}
      animate={trigger === "auto" ? "animate" : {}}
      {...props}
    >
      <Icon className={`${sizes[size]} ${colors[color]}`} />
    </motion.div>
  );
};

export default AnimatedIcon;

import { motion } from "framer-motion";
import { useState } from "react";

const EnhancedButton = ({ 
  children, 
  variant = "primary", 
  size = "md", 
  onClick, 
  className = "",
  disabled = false,
  icon: Icon,
  loading = false,
  ...props 
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const variants = {
    primary: "bg-recycle-green text-white hover:bg-recycle-dark-green",
    secondary: "border-2 border-recycle-green text-recycle-green hover:bg-recycle-green hover:text-white",
    outline: "border border-muted text-foreground hover:border-recycle-green hover:text-recycle-green",
    ghost: "text-recycle-green hover:bg-recycle-light-green/20"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl"
  };

  const LoadingSpinner = () => (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className="w-4 h-4 border-2 border-current border-t-transparent rounded-full mr-2"
    />
  );

  return (
    <motion.button
      whileHover={{ 
        scale: disabled ? 1 : 1.05,
        boxShadow: disabled ? "none" : "0 10px 25px rgba(34, 197, 94, 0.3)"
      }}
      whileTap={{ 
        scale: disabled ? 1 : 0.95 
      }}
      onTapStart={() => setIsPressed(true)}
      onTap={() => setIsPressed(false)}
      onTapCancel={() => setIsPressed(false)}
      className={`
        relative overflow-hidden rounded-full font-semibold
        transition-all duration-300 transform-gpu
        focus:outline-none focus:ring-2 focus:ring-recycle-green focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {/* Ripple Effect */}
      <motion.div
        className="absolute inset-0 bg-white/20"
        initial={{ scale: 0, opacity: 0 }}
        animate={isPressed ? { scale: 2, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.4 }}
        style={{ borderRadius: "50%" }}
      />
      
      {/* Shimmer Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
        style={{ 
          clipPath: "polygon(0 0, 100% 0, 90% 100%, -10% 100%)",
          transform: "skewX(-20deg)"
        }}
      />
      
      {/* Content */}
      <div className="relative flex items-center justify-center">
        {loading && <LoadingSpinner />}
        {Icon && !loading && (
          <motion.div
            whileHover={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.4 }}
            className="mr-2"
          >
            <Icon className="w-5 h-5" />
          </motion.div>
        )}
        <span>{children}</span>
      </div>
    </motion.button>
  );
};

export default EnhancedButton;

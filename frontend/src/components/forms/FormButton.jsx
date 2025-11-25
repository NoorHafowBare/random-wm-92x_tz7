/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - FORM BUTTON
 * ==========================================
 * Custom form button component following design system
 * Transparent with subtle border and hover effects
 * ==========================================
 */

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const FormButton = ({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  className,
  onClick,
  ...props
}) => {
  const baseStyles = cn(
    // Base button styles
    "relative inline-flex items-center justify-center",
    "font-semibold transition-all duration-300",
    "border-2 bg-transparent focus:outline-none focus:ring-0",
    "disabled:cursor-not-allowed disabled:opacity-50",
    // Custom font
    "font-poppins"
  );

  const variants = {
    primary: cn(
      "border-recycle-green text-recycle-green",
      "hover:bg-recycle-green hover:text-white hover:shadow-md hover:scale-105",
      "focus:bg-recycle-green focus:text-white",
      "active:scale-95"
    ),
    secondary: cn(
      "border-recycle-goldfish text-recycle-goldfish",
      "hover:bg-recycle-goldfish hover:text-white hover:shadow-md hover:scale-105",
      "focus:bg-recycle-goldfish focus:text-white",
      "active:scale-95"
    ),
    outline: cn(
      "border-gray-300 text-gray-700",
      "hover:border-recycle-green hover:text-recycle-green hover:shadow-md hover:scale-105",
      "focus:border-recycle-green focus:text-recycle-green",
      "active:scale-95"
    ),
    danger: cn(
      "border-red-500 text-red-500",
      "hover:bg-red-500 hover:text-white hover:shadow-md hover:scale-105",
      "focus:bg-red-500 focus:text-white",
      "active:scale-95"
    ),
  };

  const sizes = {
    sm: "px-4 py-2 text-sm rounded-md",
    md: "px-6 py-3 text-base rounded-lg",
    lg: "px-8 py-4 text-lg rounded-xl",
  };

  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        isDisabled && "hover:scale-100 hover:bg-transparent hover:shadow-none",
        className
      )}
      whileHover={!isDisabled ? { y: -2 } : {}}
      whileTap={!isDisabled ? { y: 0 } : {}}
      {...props}
    >
      {/* Loading Spinner */}
      {loading && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        </motion.div>
      )}

      {/* Button Content */}
      <div className={cn(
        "flex items-center justify-center gap-2",
        loading && "opacity-0"
      )}>
        {/* Left Icon */}
        {Icon && iconPosition === 'left' && (
          <Icon className={cn(
            "flex-shrink-0",
            size === 'sm' ? "w-4 h-4" : size === 'lg' ? "w-6 h-6" : "w-5 h-5"
          )} />
        )}

        {/* Button Text */}
        <span>{children}</span>

        {/* Right Icon */}
        {Icon && iconPosition === 'right' && (
          <Icon className={cn(
            "flex-shrink-0",
            size === 'sm' ? "w-4 h-4" : size === 'lg' ? "w-6 h-6" : "w-5 h-5"
          )} />
        )}
      </div>
    </motion.button>
  );
};

export default FormButton;

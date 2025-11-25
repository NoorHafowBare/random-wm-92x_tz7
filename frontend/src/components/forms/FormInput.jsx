/**
 * ==========================================
 * WASTE2WEALTH FRONTEND - FORM INPUT
 * ==========================================
 * Custom form input component following design system
 * Bottom border only, no full borders or background
 * ==========================================
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const FormInput = React.forwardRef(({
  label,
  type = 'text',
  error,
  icon: Icon,
  className,
  required = false,
  disabled = false,
  placeholder,
  value,
  onChange,
  onBlur,
  onFocus,
  helperText,
  showPassword,
  onTogglePassword,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(!!value);

  const handleFocus = (e) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    setHasValue(!!e.target.value);
    onBlur?.(e);
  };

  const handleChange = (e) => {
    setHasValue(!!e.target.value);
    onChange?.(e);
  };

  return (
    <div className={cn("relative w-full", className)}>
      {/* Label */}
      {label && (
        <motion.label
          className={cn(
            "absolute text-sm font-medium transition-all duration-200 pointer-events-none",
            isFocused || hasValue
              ? "top-2 left-0 text-xs text-recycle-green"
              : Icon 
                ? "top-5 left-10 text-muted-foreground"
                : "top-5 left-0 text-muted-foreground",
            error && "text-red-500",
            disabled && "text-muted-foreground opacity-50"
          )}
          animate={{
            y: isFocused || hasValue ? 0 : 0,
            scale: isFocused || hasValue ? 0.85 : 1,
          }}
          transition={{ duration: 0.2 }}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </motion.label>
      )}

      {/* Input Container */}
      <div className="relative">
        {/* Icon */}
        {Icon && (
          <div className={cn(
            "absolute left-2 top-5 w-5 h-5 transition-colors duration-200",
            isFocused ? "text-recycle-green" : "text-muted-foreground",
            error && "text-red-500",
            disabled && "text-muted-foreground opacity-50"
          )}>
            <Icon className="w-full h-full" />
          </div>
        )}

        {/* Input Field */}
        <input
          ref={ref}
          type={type}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          placeholder={placeholder}
          className={cn(
            // Base styles
            "w-full pt-8 pb-2 bg-transparent text-foreground transition-all duration-200",
            "border-0 border-b-2 border-border focus:outline-none",
            "placeholder-transparent",
            // Remove default browser styling
            "appearance-none",
            // Force transparent background on all states
            "focus:bg-transparent active:bg-transparent",
            
            // Icon padding
            Icon ? "pl-10" : "pl-0",
            
            // Password toggle button padding
            onTogglePassword && "pr-10",
            
            // Focus styles
            "focus:border-recycle-green focus:ring-0",
            
            // Error styles
            error && "border-red-500 focus:border-red-500",
            
            // Disabled styles
            disabled && "border-border opacity-50 text-muted-foreground cursor-not-allowed",
            
            // Custom font
            "font-open-sans"
          )}
          style={{ 
            backgroundColor: 'transparent',
            WebkitBoxShadow: '0 0 0 30px transparent inset',
            WebkitTextFillColor: 'inherit'
          }}
          {...props}
        />

        {/* Password Toggle Button */}
        {onTogglePassword && (
          <button
            type="button"
            onClick={onTogglePassword}
            className="absolute right-2 top-5 text-muted-foreground hover:text-foreground z-10"
          >
            {showPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        )}

        {/* Bottom border animation */}
        <motion.div
          className={cn(
            "absolute bottom-0 left-0 h-0.5 bg-recycle-green",
            error && "bg-red-500"
          )}
          initial={{ width: 0 }}
          animate={{ 
            width: isFocused ? "100%" : "0%" 
          }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mt-1 text-sm text-red-500 font-medium"
        >
          {error}
        </motion.div>
      )}

      {/* Helper Text */}
      {props.helperText && !error && (
        <div className="mt-1 text-xs text-muted-foreground">
          {props.helperText}
        </div>
      )}
    </div>
  );
});

FormInput.displayName = 'FormInput';

export default FormInput;

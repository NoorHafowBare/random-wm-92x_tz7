import { motion } from "framer-motion";

const LoadingSpinner = () => {
  // Recycling symbol SVG component
  const RecyclingSymbol = () => (
    <svg className="w-24 h-24" viewBox="0 0 100 100" fill="none">
      <motion.path
        d="M50 15 L35 35 L25 25 L40 5 L60 5 L75 25 L65 35 L50 15 Z"
        fill="#22c55e"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      />
      <motion.path
        d="M75 25 L95 40 L95 60 L75 75 L65 65 L80 50 L80 30 L75 25 Z"
        fill="#22c55e"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
      />
      <motion.path
        d="M25 75 L5 60 L5 40 L25 25 L35 35 L20 50 L20 70 L25 75 Z"
        fill="#22c55e"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      />
      <motion.circle
        cx="50"
        cy="50"
        r="8"
        fill="#16a34a"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.2, 1] }}
        transition={{ duration: 0.8, delay: 0.8 }}
      />
    </svg>
  );

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-recycle-light-green/20 via-white to-recycle-light-green/10 z-50 flex items-center justify-center">
      <div className="text-center">
        {/* Animated Recycling Symbol */}
        <motion.div
          initial={{ scale: 0, rotate: -180, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 relative"
        >
          <div className="relative">
            {/* Outer rotating ring */}
            <motion.div
              className="absolute inset-0 w-32 h-32 border-4 border-recycle-green/30 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Recycling symbol */}
            <div className="flex items-center justify-center w-32 h-32">
              <RecyclingSymbol />
            </div>
            
            {/* Floating particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-recycle-green rounded-full"
                style={{
                  top: `${20 + Math.sin(i * Math.PI / 3) * 40}%`,
                  left: `${20 + Math.cos(i * Math.PI / 3) * 40}%`,
                }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Animated Loading Bars */}
        <motion.div
          className="flex justify-center space-x-2 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 h-8 bg-gradient-to-t from-recycle-green to-recycle-light-green rounded-full"
              animate={{
                scaleY: [0.3, 1, 0.3],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.1,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>

        {/* Progress Text with Typewriter Effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="space-y-2"
        >
          <motion.h3
            className="text-2xl font-bold bg-gradient-to-r from-recycle-green to-recycle-dark-green bg-clip-text text-transparent"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Waste2Wealth
          </motion.h3>
          
          <motion.p
            className="text-recycle-green font-medium"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            Transforming waste into opportunity...
          </motion.p>
          
          {/* Loading Progress */}
          <motion.div
            className="w-48 h-1 bg-recycle-light-green/30 rounded-full mx-auto mt-4 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-recycle-green to-recycle-goldfish rounded-full"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5, ease: "easeInOut", delay: 1.5 }}
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
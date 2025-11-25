import { motion } from "framer-motion";

// Pulsing Dots Spinner
export const PulsingDotsSpinner = () => (
  <div className="flex justify-center space-x-2">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        className="w-3 h-3 bg-cmme-blue rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          delay: i * 0.2,
        }}
      />
    ))}
  </div>
);

// Rotating Circle Spinner
export const RotatingCircleSpinner = () => (
  <div className="flex justify-center">
    <motion.div
      className="w-8 h-8 border-4 border-cmme-blue border-t-transparent rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

// Bouncing Balls Spinner
export const BouncingBallsSpinner = () => (
  <div className="flex justify-center space-x-1">
    {[0, 1, 2, 3].map((i) => (
      <motion.div
        key={i}
        className="w-2 h-2 bg-cmme-orange rounded-full"
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          delay: i * 0.1,
        }}
      />
    ))}
  </div>
);

// Wave Spinner
export const WaveSpinner = () => (
  <div className="flex justify-center space-x-1">
    {[0, 1, 2, 3, 4].map((i) => (
      <motion.div
        key={i}
        className="w-1 h-8 bg-cmme-blue rounded-full"
        animate={{
          scaleY: [1, 2, 1],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          delay: i * 0.1,
        }}
      />
    ))}
  </div>
);

// Morphing Circle Spinner
export const MorphingCircleSpinner = () => (
  <div className="flex justify-center">
    <motion.div
      className="w-8 h-8 bg-cmme-blue rounded-full"
      animate={{
        scale: [1, 1.2, 1],
        borderRadius: ["50%", "25%", "50%"],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  </div>
);

// Pulse Ring Spinner
export const PulseRingSpinner = () => (
  <div className="flex justify-center">
    <div className="relative">
      <motion.div
        className="w-12 h-12 border-2 border-cmme-blue rounded-full"
        animate={{
          scale: [1, 1.5],
          opacity: [1, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeOut",
        }}
      />
      <motion.div
        className="absolute inset-0 w-12 h-12 border-2 border-cmme-orange rounded-full"
        animate={{
          scale: [1, 1.5],
          opacity: [1, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          delay: 0.5,
          ease: "easeOut",
        }}
      />
    </div>
  </div>
);

// Typing Dots Spinner
export const TypingDotsSpinner = () => (
  <div className="flex justify-center space-x-1">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        className="w-2 h-2 bg-cmme-blue rounded-full"
        animate={{
          y: [0, -8, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          delay: i * 0.2,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

// Square Grid Spinner
export const SquareGridSpinner = () => (
  <div className="grid grid-cols-3 gap-1 w-6 h-6">
    {Array.from({ length: 9 }).map((_, i) => (
      <motion.div
        key={i}
        className="w-1 h-1 bg-cmme-blue rounded-sm"
        animate={{
          scale: [1, 0.5, 1],
          opacity: [1, 0.3, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          delay: i * 0.1,
        }}
      />
    ))}
  </div>
);

// Expanding Circles Spinner
export const ExpandingCirclesSpinner = () => (
  <div className="flex justify-center">
    <div className="relative w-8 h-8">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 border-2 border-cmme-blue rounded-full"
          animate={{
            scale: [0, 1],
            opacity: [1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  </div>
);

// Spiral Spinner
export const SpiralSpinner = () => (
  <div className="flex justify-center">
    <motion.div
      className="w-8 h-8 border-4 border-transparent border-t-cmme-blue border-r-cmme-orange rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

// Default export for the main component
export default PulsingDotsSpinner;
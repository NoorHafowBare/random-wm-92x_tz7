import { motion } from "framer-motion";
import { MapPin, Clock, Recycle, Leaf, ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

const TruckAnimationSection = () => {
  const route = [
    { x: 10, y: 50, name: "Household Pickup", icon: "🏠" },
    { x: 30, y: 30, name: "Recycling companies", icon: "🏢" },
    { x: 60, y: 70, name: "Community Center", icon: "🏛️" },
    { x: 85, y: 40, name: "Recycling Plant", icon: "♻️" }
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-recycle-green via-green-600 to-emerald-700 overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col min-h-screen">
        {/* Animation Container - Now at the top */}
        <motion.div 
          className="relative bg-white rounded-3xl shadow-2xl p-8 min-h-[400px] overflow-hidden mt-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Background Map Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#10b981" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>

          {/* Route Points */}
          {route.map((point, index) => (
            <motion.div
              key={point.name}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <motion.div
                  className="w-16 h-16 bg-white rounded-full shadow-[var(--shadow-large)] flex items-center justify-center text-2xl border-4 border-recycle-green"
                  whileHover={{ scale: 1.1 }}
                  animate={{ 
                    boxShadow: [
                      "0 10px 30px -10px rgba(16, 185, 129, 0.3)",
                      "0 20px 40px -10px rgba(16, 185, 129, 0.5)",
                      "0 10px 30px -10px rgba(16, 185, 129, 0.3)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {point.icon}
                </motion.div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-recycle-green whitespace-nowrap">
                  {point.name}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Animated Truck */}
          <motion.div
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
            animate={{
              left: ["10%", "30%", "60%", "85%"],
              top: ["50%", "30%", "70%", "40%"]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <motion.div
              className="relative"
              animate={{ rotate: [0, -20, 20, -10, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              {/* Truck SVG */}
              <svg width="40" height="24" viewBox="0 0 40 24" className="text-recycle-green">
                <rect x="0" y="8" width="24" height="12" rx="2" fill="currentColor"/>
                <rect x="20" y="4" width="16" height="16" rx="2" fill="currentColor"/>
                <circle cx="8" cy="20" r="3" fill="#f59e0b"/>
                <circle cx="28" cy="20" r="3" fill="#f59e0b"/>
                <rect x="2" y="10" width="6" height="6" rx="1" fill="white"/>
                <rect x="10" y="10" width="6" height="6" rx="1" fill="white"/>
              </svg>
              
              {/* Exhaust Animation */}
              <motion.div
                className="absolute -left-2 top-1"
                animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                <div className="w-2 h-2 bg-gray-300 rounded-full opacity-50"></div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Route Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            <motion.path
              d="M 10 50 Q 20 40 30 30 Q 45 50 60 70 Q 72 55 85 40"
              stroke="url(#routeGradient)"
              strokeWidth="0.5"
              fill="none"
              strokeDasharray="2,2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 3, ease: "easeInOut" }}
              viewport={{ once: true }}
            />
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Hero Content - Now at the bottom */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center py-16 flex-1 flex flex-col justify-center"
        >
          <motion.h1 
            className="hero-text text-foreground dark:text-white mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            Real-Time Tracking in Action
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-foreground dark:text-green-100 mb-8 leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            Watch how our smart trucks optimize routes and provide live updates for efficient waste collection
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Link
              to="/services"
              className="btn-accent inline-flex items-center space-x-2 group bg-white text-recycle-green hover:bg-green-50"
            >
              <span>Book Pickup</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              to="/contact"
              className="btn-primary inline-flex items-center justify-center bg-transparent border-2 border-foreground dark:border-white text-foreground dark:text-white hover:bg-foreground dark:hover:bg-white hover:text-background dark:hover:text-recycle-green"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Demo
            </Link>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="grid md:grid-cols-4 gap-6 mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          {[
            { icon: MapPin, title: "GPS Tracking", desc: "Real-time location updates" },
            { icon: Clock, title: "Smart Scheduling", desc: "Optimized pickup times" },
            { icon: Recycle, title: "Route Optimization", desc: "Efficient collection paths" },
            { icon: Leaf, title: "Green Impact", desc: "Reduced carbon footprint" }
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.8 + (index * 0.1) }}
              className="text-center bg-white/20 backdrop-blur-sm rounded-xl p-6 border border-white/30 hover:bg-white/30 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-white/20 dark:bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-foreground dark:text-white" />
              </div>
              <h3 className="font-semibold text-foreground dark:text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-foreground dark:text-green-100">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TruckAnimationSection;
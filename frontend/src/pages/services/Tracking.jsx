import { motion } from "framer-motion";
import { MapPin, Clock, Truck, Smartphone } from "lucide-react";

const Tracking = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-r from-recycle-green to-recycle-dark-green flex items-center justify-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-white px-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Real-time Tracking</h1>
          <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto">
            Know exactly when your waste will be collected
          </p>
        </motion.div>
      </div>

      {/* Tracking Features */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Track Your Collection</h2>
            <p className="text-xl text-muted-foreground">
              Stay informed with real-time updates
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <MapPin className="w-8 h-8" />,
                title: "Live Location",
                description: "See exactly where your collection truck is on the map"
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "ETA Updates",
                description: "Get accurate arrival time estimates"
              },
              {
                icon: <Truck className="w-8 h-8" />,
                title: "Route Optimization",
                description: "Our trucks take the most efficient routes"
              },
              {
                icon: <Smartphone className="w-8 h-8" />,
                title: "Mobile Alerts",
                description: "Receive push notifications and SMS updates"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 text-center shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-300 border border-border"
              >
                <div className="text-recycle-green mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Demo */}
      <div className="relative bg-gradient-to-br from-secondary to-background py-24 px-4 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-10 right-10 w-32 h-32 bg-recycle-green/5 rounded-full"
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360] 
            }}
            transition={{ duration: 25, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-10 left-10 w-24 h-24 bg-blue-500/5 rounded-full"
            animate={{ 
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0] 
            }}
            transition={{ duration: 20, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Professional Dashboard Container */}
              <div className="bg-card rounded-3xl p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border border-border relative overflow-hidden">
                {/* Header with gradient accent */}
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Live Tracking Dashboard</h3>
                    <p className="text-muted-foreground text-sm">Real-time waste collection monitoring</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-3 h-3 bg-green-500 rounded-full"
                    />
                    <span className="text-sm font-medium text-green-600">Live</span>
                  </div>
                </div>

                {/* Truck Status Card */}
                <div className="bg-gradient-to-r from-recycle-green to-emerald-600 rounded-2xl p-6 mb-6 text-white relative overflow-hidden">
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" viewBox="0 0 60 60">
                      <defs>
                        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
                          <circle cx="6" cy="6" r="1" fill="white"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#dots)" />
                    </svg>
                  </div>
                  
                  <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <Truck className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">Truck #RS-2024</h4>
                          <p className="text-white/80 text-sm">Driver: Ahmed Hassan</p>
                        </div>
                      </div>
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm border border-white/30"
                      >
                        <span className="text-sm font-semibold">En Route</span>
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Interactive Map Area */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 mb-6 relative overflow-hidden border border-blue-100">
                  {/* Map grid background */}
                  <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <defs>
                        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#3b82f6" strokeWidth="0.5"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>

                  {/* Route visualization */}
                  <div className="relative h-48">
                    {/* Route line */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 180">
                      <motion.path
                        d="M 20 90 Q 80 60 150 90 Q 220 120 280 90"
                        stroke="url(#routeGradient)"
                        strokeWidth="3"
                        fill="none"
                        strokeDasharray="8,4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                      />
                      <defs>
                        <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#10b981" />
                          <stop offset="50%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Location markers */}
                    <motion.div
                      className="absolute top-16 left-4"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                    >
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 whitespace-nowrap">
                        Start Point
                      </div>
                    </motion.div>

                    <motion.div
                      className="absolute top-20 right-4"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.7 }}
                    >
                      <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 whitespace-nowrap">
                        Your Location
                      </div>
                    </motion.div>

                    {/* Animated truck */}
                    <motion.div
                      className="absolute"
                      animate={{
                        left: ["5%", "35%", "65%"],
                        top: ["45%", "35%", "45%"]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    >
                      <div className="relative">
                        <motion.div
                          animate={{ 
                            y: [0, -2, 0],
                            rotate: [0, 2, -2, 0] 
                          }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                          className="text-2xl"
                        >
                          🚚
                        </motion.div>
                        {/* Dust trail */}
                        <motion.div
                          className="absolute -right-3 top-1"
                          animate={{ 
                            opacity: [0.3, 0.6, 0.3],
                            scale: [0.5, 1, 1.5],
                            x: [5, 10, 15]
                          }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <div className="w-2 h-2 bg-gray-300 rounded-full opacity-40"></div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Real-time Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "ETA", value: "12 min", icon: "⏱️", color: "bg-blue-50 text-blue-700" },
                    { label: "Distance", value: "1.8 km", icon: "📍", color: "bg-green-50 text-green-700" },
                    { label: "Speed", value: "45 km/h", icon: "⚡", color: "bg-orange-50 text-orange-700" }
                  ].map((stat, index) => (
                  <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                      className={`${stat.color} rounded-xl p-4 text-center`}
                    >
                      <div className="text-2xl mb-1">{stat.icon}</div>
                      <div className="font-bold text-lg">{stat.value}</div>
                      <div className="text-sm opacity-80">{stat.label}</div>
                  </motion.div>
                  ))}
                </div>

                {/* Live Updates */}
                <div className="space-y-3">
                  <h5 className="font-semibold text-gray-900 mb-3">Live Updates</h5>
                  {[
                    { time: "2 min ago", text: "Truck departed from previous location", status: "complete" },
                    { time: "Now", text: "En route to your pickup location", status: "active" },
                    { time: "12 min", text: "Estimated arrival at your location", status: "pending" }
                  ].map((update, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 1.5 + index * 0.2 }}
                      className="flex items-center space-x-3"
                    >
                      <div className={`w-3 h-3 rounded-full ${
                        update.status === 'complete' ? 'bg-green-500' :
                        update.status === 'active' ? 'bg-blue-500 animate-pulse' :
                        'bg-gray-300'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm text-gray-700">{update.text}</p>
                        <p className="text-xs text-gray-500">{update.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold text-foreground">
                Never Miss a Pickup Again
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-green rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Proactive Notifications</h4>
                    <p className="text-muted-foreground">Get alerts when your truck is 30, 15, and 5 minutes away</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-green rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Delay Notifications</h4>
                    <p className="text-muted-foreground">Immediate updates if there are any schedule changes</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-green rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Completion Confirmation</h4>
                    <p className="text-muted-foreground">Photo confirmation when your pickup is complete</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-recycle-green py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Experience Smart Tracking</h2>
            <p className="text-xl text-white/90 mb-8">
              Join the future of waste management with real-time visibility
            </p>
            <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium">
              Start Tracking Today
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Tracking;
import { motion } from "framer-motion";
import { Play, Users, Recycle, Globe, ArrowRight } from "lucide-react";
import { useState } from "react";

const VideoIntroSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const stats = [
    { icon: Users, number: "10K+", label: "Happy Customers", color: "text-blue-500" },
    { icon: Recycle, number: "50M+", label: "Kg Recycled", color: "text-green-500" },
    { icon: Globe, number: "25+", label: "Cities Served", color: "text-orange-500" }
  ];

  const handlePlayVideo = () => {
    setIsPlaying(true);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-secondary to-background relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-recycle-green/10 rounded-full"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360] 
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-24 h-24 bg-recycle-goldfish/10 rounded-full"
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0] 
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Video Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] group-hover:shadow-[0_35px_60px_-12px_rgba(0,0,0,0.3)] transition-all duration-500">
              {!isPlaying ? (
                <>
                  {/* Video Thumbnail */}
                  <div className="relative">
                    <video
                      className="w-full h-[400px] object-cover"
                      muted
                      loop
                      autoPlay
                      playsInline
                    >
                      <source src="/lovable-uploads/video-banner.mp4" type="video/mp4" />
                    </video>
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <motion.button
                        onClick={handlePlayVideo}
                        className="w-20 h-20 bg-card/90 hover:bg-card rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300 backdrop-blur-sm"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Play className="w-8 h-8 text-recycle-green ml-1" fill="currentColor" />
                      </motion.button>
                    </div>
                  </div>
                </>
              ) : (
                <video
                  className="w-full h-[400px] object-cover"
                  controls
                  autoPlay
                  playsInline
                >
                  <source src="/lovable-uploads/video-banner.mp4" type="video/mp4" />
                </video>
              )}
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-8 -right-8 hidden lg:block">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] border border-border"
              >
                <div className="flex items-center space-x-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <stat.icon className={`w-6 h-6 mx-auto mb-1 ${stat.color}`} />
                      <div className="font-bold text-lg text-foreground">{stat.number}</div>
                      <div className="text-xs text-muted-foreground">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-recycle-green/10 text-recycle-green border border-recycle-green/20">
                <Recycle className="w-4 h-4 mr-2" />
                Revolutionary Waste Management
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-5xl font-bold text-foreground leading-tight"
            >
              Transforming
              <motion.span
                className="text-recycle-green"
                animate={{ 
                  textShadow: [
                    "0 0 0px rgba(16, 185, 129, 0)",
                    "0 0 20px rgba(16, 185, 129, 0.3)",
                    "0 0 0px rgba(16, 185, 129, 0)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {" "}Africa's Cities
              </motion.span>
              <br />
              One Pickup at a Time
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              Watch how RecycleSmart is revolutionizing waste management across Africa with 
              smart technology, sustainable practices, and community-driven solutions that 
              create cleaner cities and brighter futures.
            </motion.p>

            {/* Feature Points */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {[
                "Real-time tracking and smart route optimization",
                "Community engagement and environmental education",
                "Data-driven insights for sustainable city planning"
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-recycle-green rounded-full flex items-center justify-center mt-0.5">
                    <svg className="w-3 h-3 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-foreground font-medium">{feature}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -12px rgba(16, 185, 129, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-4 bg-recycle-green text-primary-foreground rounded-full font-semibold text-lg shadow-lg hover:bg-recycle-green/90 transition-all duration-300 group"
              >
                Get Started Today
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-4 border-2 border-border text-foreground rounded-full font-semibold text-lg hover:border-recycle-green hover:text-recycle-green transition-all duration-300"
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Mobile Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="lg:hidden mt-16 grid grid-cols-3 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-card rounded-2xl shadow-lg border border-border"
            >
              <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
              <div className="font-bold text-2xl text-foreground">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VideoIntroSection;

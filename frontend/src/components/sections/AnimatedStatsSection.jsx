import { useState, useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { Recycle, Users, Leaf, TrendingUp, Globe, Award } from "lucide-react";

const AnimatedStatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });
  const controls = useAnimation();

  const stats = [
    {
      icon: Users,
      number: 50000,
      suffix: "+",
      label: "Happy Customers",
      description: "Households and businesses served",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: Recycle,
      number: 2500,
      suffix: " tons",
      label: "Waste Processed",
      description: "Monthly waste collection",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-500/10"
    },
    {
      icon: Leaf,
      number: 850,
      suffix: " tons",
      label: "CO₂ Saved",
      description: "Annual carbon footprint reduction",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "bg-emerald-500/10"
    },
    {
      icon: Globe,
      number: 25,
      suffix: "+",
      label: "Cities Served",
      description: "Across multiple countries",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-500/10"
    },
    {
      icon: TrendingUp,
      number: 95,
      suffix: "%",
      label: "Efficiency Rate",
      description: "Waste diversion from landfills",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-500/10"
    },
    {
      icon: Award,
      number: 15,
      suffix: "+",
      label: "Awards Won",
      description: "Environmental excellence recognition",
      color: "from-yellow-500 to-yellow-600",
      bgColor: "bg-yellow-500/10"
    }
  ];

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const CounterAnimation = ({ number, suffix, duration = 2 }) => {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
      if (isInView && !hasAnimated) {
        setHasAnimated(true);
        const startTime = Date.now();
        const endTime = startTime + duration * 1000;

        const updateCount = () => {
          const now = Date.now();
          const progress = Math.min((now - startTime) / (endTime - startTime), 1);
          
          // Easing function for smooth animation
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const currentCount = Math.floor(easeOut * number);
          
          setCount(currentCount);

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          }
        };

        requestAnimationFrame(updateCount);
      }
    }, [isInView, number, duration, hasAnimated]);

    return (
      <span className="tabular-nums">
        {count.toLocaleString()}{suffix}
      </span>
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.8
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-recycle-green rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-recycle-goldfish rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-recycle-light-green rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 }
          }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-time statistics showcasing our commitment to environmental sustainability and customer satisfaction
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="group relative"
            >
              <div className="relative bg-card rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-border hover:border-recycle-green/30 overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 ${stat.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className="mb-6"
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: [0, -10, 10, 0],
                      transition: { duration: 0.5 }
                    }}
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                      <stat.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </motion.div>

                  {/* Number */}
                  <motion.div 
                    className="mb-4"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
                    transition={{ delay: index * 0.2 + 0.5, duration: 0.5 }}
                  >
                    <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      <CounterAnimation 
                        number={stat.number} 
                        suffix={stat.suffix}
                        duration={2 + index * 0.3}
                      />
                    </div>
                  </motion.div>

                  {/* Label */}
                  <motion.h3 
                    className="text-xl font-bold text-foreground mb-2 group-hover:text-recycle-green transition-colors duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: index * 0.2 + 0.8 }}
                  >
                    {stat.label}
                  </motion.h3>

                  {/* Description */}
                  <motion.p 
                    className="text-muted-foreground text-sm leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: index * 0.2 + 1 }}
                  >
                    {stat.description}
                  </motion.p>

                  {/* Animated Border */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-recycle-green to-recycle-goldfish"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: "100%" } : { width: 0 }}
                    transition={{ delay: index * 0.2 + 1.2, duration: 0.8 }}
                  />
                </div>

                {/* Floating Particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-recycle-green/30 rounded-full"
                      style={{
                        top: `${20 + i * 25}%`,
                        right: `${10 + i * 15}%`,
                      }}
                      animate={isInView ? {
                        y: [0, -20, 0],
                        opacity: [0.3, 1, 0.3],
                      } : {}}
                      transition={{
                        duration: 2 + i * 0.5,
                        repeat: Infinity,
                        delay: index * 0.3 + i * 0.2,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-center mt-16"
        >
          <motion.div 
            className="inline-block bg-gradient-to-r from-recycle-light-green/20 to-recycle-light-green/10 rounded-2xl p-8 backdrop-blur-sm"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Join Our Growing Community
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl">
              Be part of the solution. Start your sustainable waste management journey today.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-recycle-green text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-recycle-dark-green transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              Get Started Today
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AnimatedStatsSection;

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Truck, Users, Leaf, Building } from "lucide-react";

const QuickStatsSection = () => {
  const [counts, setCounts] = useState({ pickups: 0, users: 0, co2: 0, cities: 0 });

  const stats = [
    {
      icon: Truck,
      value: 2500,
      suffix: "+",
      label: "Successful Pickups",
      key: "pickups",
      color: "text-recycle-green"
    },
    {
      icon: Users,
      value: 15000,
      suffix: "+",
      label: "Active Users",
      key: "users",
      color: "text-recycle-goldfish"
    },
    {
      icon: Leaf,
      value: 45,
      suffix: " tons",
      label: "CO₂ Saved",
      key: "co2",
      color: "text-recycle-green"
    },
    {
      icon: Building,
      value: 12,
      suffix: " cities",
      label: "Cities Served",
      key: "cities",
      color: "text-recycle-goldfish"
    }
  ];

  const animateCount = (targetValue,key, duration = 2000) => {
    const startTime = Date.now();
    const startValue = 0;
    
    const updateCount = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(startValue + (targetValue - startValue) * easeOutQuart);
      
      setCounts(prev => ({ ...prev, [key]: currentValue }));
      
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };
    
    requestAnimationFrame(updateCount);
  };

  useEffect(() => {
    // Start animations with staggered delays
    stats.forEach((stat, index) => {
      setTimeout(() => {
        animateCount(stat.value, stat.key);
      }, index * 200);
    });
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-recycle-light-green via-background to-recycle-light-goldfish">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Our Impact So Far</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real numbers, real impact. See how RecycleSmart is transforming waste management across Africa.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              className="text-center p-6 bg-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-border"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${stat.color.includes('green') ? 'bg-recycle-light-green' : 'bg-recycle-light-goldfish'} rounded-full mb-4`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              
              <div className="space-y-2">
                <div className="text-4xl font-bold text-foreground">
                  <span className={stat.color}>
                    {counts[stat.key].toLocaleString()}
                  </span>
                  <span className="text-2xl text-muted-foreground">{stat.suffix}</span>
                </div>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-lg text-muted-foreground italic">
            "Every pickup makes a difference. Together, we're building a cleaner, greener Africa."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default QuickStatsSection;
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Leaf, Users, Building, Globe, TrendingUp, Heart } from "lucide-react";

const EnvironmentalImpactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [counters, setCounters] = useState({
    co2Saved: 0,
    jobsCreated: 0,
    citiesServed: 0,
    wasteProcessed: 0,
    treesPlanted: 0,
    communitiesHelped: 0
  });

  const finalValues = {
    co2Saved: 15000,
    jobsCreated: 1200,
    citiesServed: 12,
    wasteProcessed: 50000,
    treesPlanted: 8500,
    communitiesHelped: 150
  };

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const stepTime = duration / steps;

      const interval = setInterval(() => {
        setCounters(prev => ({
          co2Saved: Math.min(prev.co2Saved + Math.ceil(finalValues.co2Saved / steps), finalValues.co2Saved),
          jobsCreated: Math.min(prev.jobsCreated + Math.ceil(finalValues.jobsCreated / steps), finalValues.jobsCreated),
          citiesServed: Math.min(prev.citiesServed + Math.ceil(finalValues.citiesServed / steps), finalValues.citiesServed),
          wasteProcessed: Math.min(prev.wasteProcessed + Math.ceil(finalValues.wasteProcessed / steps), finalValues.wasteProcessed),
          treesPlanted: Math.min(prev.treesPlanted + Math.ceil(finalValues.treesPlanted / steps), finalValues.treesPlanted),
          communitiesHelped: Math.min(prev.communitiesHelped + Math.ceil(finalValues.communitiesHelped / steps), finalValues.communitiesHelped)
        }));
      }, stepTime);

      const timeout = setTimeout(() => clearInterval(interval), duration);
      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [isInView]);

  const impacts = [
    {
      icon: Leaf,
      value: counters.co2Saved,
      label: "Tons CO₂ Saved",
      suffix: "",
      color: "text-green-600",
      bgColor: "bg-green-100",
      description: "Carbon emissions prevented through smart waste management"
    },
    {
      icon: Users,
      value: counters.jobsCreated,
      label: "Jobs Created",
      suffix: "",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      description: "Direct employment opportunities in waste collection"
    },
    {
      icon: Building,
      value: counters.citiesServed,
      label: "Cities Served",
      suffix: "",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      description: "Growing network across African urban centers"
    },
    {
      icon: TrendingUp,
      value: counters.wasteProcessed,
      label: "Tons Waste Processed",
      suffix: "",
      color: "text-recycle-goldfish",
      bgColor: "bg-yellow-100",
      description: "Total waste diverted from landfills to recycling"
    },
    {
      icon: Globe,
      value: counters.treesPlanted,
      label: "Trees Planted",
      suffix: "",
      color: "text-green-700",
      bgColor: "bg-green-200",
      description: "Trees planted through our offset programs"
    },
    {
      icon: Heart,
      value: counters.communitiesHelped,
      label: "Communities Helped",
      suffix: "",
      color: "text-red-600",
      bgColor: "bg-red-100",
      description: "Local communities benefiting from our services"
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-green-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 4, repeat: Infinity }
          }}
          className="absolute -top-20 -left-20 text-green-200 text-9xl opacity-30"
        >
          ♻️
        </motion.div>
        <motion.div
          animate={{ 
            rotate: -360,
            y: [0, -50, 0]
          }}
          transition={{ 
            rotate: { duration: 15, repeat: Infinity, ease: "linear" },
            y: { duration: 3, repeat: Infinity }
          }}
          className="absolute top-20 right-20 text-green-300 text-6xl opacity-30"
        >
          🌱
        </motion.div>
        <motion.div
          animate={{ 
            x: [-100, 100, -100],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-20 left-1/4 text-green-200 text-7xl opacity-30"
        >
          🌍
        </motion.div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title text-recycle-green">Our Environmental Impact</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every pickup makes a difference. Here's the positive impact we're creating together across Africa.
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-recycle-green via-recycle-goldfish to-recycle-green mx-auto mt-6 rounded-full"></div>
        </motion.div>

        {/* Impact Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {impacts.map((impact, index) => (
            <motion.div
              key={impact.label}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-300 border border-border group"
            >
              <div className="text-center">
                <div className={`w-20 h-20 ${impact.bgColor} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <impact.icon className={`w-10 h-10 ${impact.color}`} />
                </div>
                
                <motion.div
                  className="text-4xl font-bold mb-2"
                  style={{ color: impact.color.replace('text-', '#') }}
                >
                  {impact.value.toLocaleString()}{impact.suffix}
                </motion.div>
                
                <h3 className="text-lg font-semibold text-foreground mb-3">{impact.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{impact.description}</p>
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className="h-2 rounded-full"
                    style={{ backgroundColor: impact.color.replace('text-', '#') }}
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 2, delay: index * 0.2 }}
                    viewport={{ once: true }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-card rounded-3xl p-12 shadow-[var(--shadow-extra-large)] border border-border">
            <h3 className="text-3xl font-bold text-recycle-green mb-6">
              Be Part of the Change
            </h3>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of Africans making a real environmental impact. Every pickup counts towards a cleaner, greener future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary bg-recycle-green text-primary-foreground hover:bg-recycle-green/90"
              >
                Schedule Your First Pickup
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline border-2 border-recycle-goldfish text-recycle-goldfish hover:bg-recycle-goldfish hover:text-primary-foreground"
              >
                Learn More About Impact
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EnvironmentalImpactSection;
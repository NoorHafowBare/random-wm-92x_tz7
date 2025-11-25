import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";


const StatsCounter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [hasAnimated, setHasAnimated] = useState(false);

  const stats: StatItem[] = [
    { number: 2000, label: "Youth Trained", suffix: "+", icon: "👥" },
    { number: 15, label: "Communities Served", suffix: "+", icon: "🏘️" },
    { number: 500, label: "Families Supported", suffix: "+", icon: "👨‍👩‍👧‍👦" },
    { number: 12, label: "Years of Impact", suffix: "+", icon: "📅" }
  ];

  useEffect(() => {
    if (isInView && !hasAnimated) {
      stats.forEach((stat, index) => {
        const element = document.getElementById(`stat-${index}`);
        if (element) {
          gsap.fromTo(
            element,
            { 
              textContent: 0,
              opacity: 0,
              scale: 0.8
            },
            {
              textContent: stat.number,
              opacity: 1,
              scale: 1,
              duration: 2,
              delay: index * 0.2,
              ease: "power2.out",
              snap: { textContent: 1 },
              onUpdate: function() {
                const currentValue = Math.round(this.targets()[0].textContent);
                element.textContent = currentValue.toLocaleString();
              }
            }
          );
        }
      });
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated, stats]);

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-cmme-blue to-cmme-blue/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title text-white mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Since 2011, CMME has been making a tangible difference in the lives 
            of marginalized communities across Somalia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 card-hover">
                {/* Icon */}
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                
                {/* Number */}
                <div className="mb-2">
                  <span 
                    id={`stat-${index}`}
                    className="text-4xl md:text-5xl font-bold text-white"
                  >
                    0
                  </span>
                  <span className="text-4xl md:text-5xl font-bold text-cmme-orange">
                    {stat.suffix}
                  </span>
                </div>
                
                {/* Label */}
                <p className="text-blue-100 font-medium text-lg">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-blue-100 mb-6 text-lg">
            Join us in creating lasting change for marginalized communities
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-accent"
          >
            Get Involved Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsCounter;
import { motion } from "framer-motion";
import { ArrowRight, Users, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const CallToActionSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-recycle-green via-recycle-green/90 to-recycle-green/80" />
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-white bg-opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:60px_60px]" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center justify-center mb-6">
              <Users className="w-12 h-12 text-recycle-goldfish mr-4" />
              <Leaf className="w-12 h-12 text-white" />
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-foreground dark:text-white mb-6 leading-tight">
              Join Thousands Making 
              <span className="block text-recycle-goldfish">Africa Greener</span>
            </h2>
            
            <p className="text-xl text-foreground dark:text-white/90 max-w-3xl mx-auto leading-relaxed">
              Be part of the waste management revolution. Every pickup counts, every action matters, 
              and every user helps build a sustainable future for African cities.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link
              to="/services"
              className="group inline-flex items-center space-x-3 bg-recycle-goldfish hover:bg-recycle-goldfish/90 text-black dark:text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent"
            >
              <span>Book Your First Pickup</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              to="/about"
              className="group inline-flex items-center space-x-3 bg-transparent hover:bg-white/10 text-foreground dark:text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 border-2 border-foreground dark:border-white hover:border-recycle-goldfish"
            >
              <span>Learn More</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            {[
              { number: "24/7", label: "Smart Booking", icon: "📱" },
              { number: "100%", label: "Climate Friendly", icon: "🌱" },
              { number: "Real-time", label: "Impact Tracking", icon: "📊" }
            ].map((feature, index) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20"
              >
                <div className="text-3xl mb-2">{feature.icon}</div>
                <div className="text-2xl font-bold text-recycle-goldfish mb-1">{feature.number}</div>
                <div className="text-foreground dark:text-white/90">{feature.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;
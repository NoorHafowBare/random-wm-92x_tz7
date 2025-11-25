import { motion } from "framer-motion";
import { AlertTriangle, Leaf, Truck, BarChart3 } from "lucide-react";

const WhyRecycleSmartSection = () => {
  const features = [
    {
      icon: Leaf,
      title: "Climate-Friendly Pickups",
      description: "Reduce CO₂ emissions with optimized routes and electric vehicles"
    },
    {
      icon: Truck,
      title: "Efficient Collection",
      description: "Smart scheduling eliminates waste overflow and improves city cleanliness"
    },
    {
      icon: BarChart3,
      title: "Impact Tracking",
      description: "Detailed reports show your environmental contribution and savings"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.3)" }}
      >
        <source src="/lovable-uploads/video-banner.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-recycle-green/90 via-recycle-green/70 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Problem Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <div className="flex items-center mb-6">
              <AlertTriangle className="w-12 h-12 text-recycle-goldfish mr-4" />
              <h2 className="text-4xl font-bold">The Problem</h2>
            </div>
            
            <div className="space-y-4 text-lg leading-relaxed">
              <p>African cities face a waste crisis with overflowing dumps and inefficient collection systems.</p>
              <p>Traditional waste management contributes to pollution, health risks, and climate change.</p>
              <p>Communities lack access to sustainable, reliable waste solutions.</p>
            </div>
          </motion.div>

          {/* Solution Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <h2 className="text-4xl font-bold mb-8">Our Solution</h2>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 p-4 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20"
                >
                  <div className="flex-shrink-0">
                    <feature.icon className="w-8 h-8 text-recycle-goldfish" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-white/90">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyRecycleSmartSection;
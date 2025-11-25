import { motion } from "framer-motion";
import { Users, Building2, MapPin, TrendingUp } from "lucide-react";

const Overview = () => {
  const stakeholders = [
    {
      icon: <Users className="w-12 h-12" />,
      title: "Households",
      description: "Families looking for convenient waste management solutions",
      link: "/advertising/households"
    },
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "SMEs",
      description: "Small and medium enterprises needing bulk collection services",
      link: "/advertising/sme"
    },
    {
      icon: <MapPin className="w-12 h-12" />,
      title: "City Councils",
      description: "Municipal authorities seeking efficient waste management",
      link: "/advertising/councils"
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Sustainability",
      description: "Environmental impact and future growth plans",
      link: "/advertising/impact"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section with Video Background */}
      <div className="relative h-screen bg-gradient-to-r from-recycle-green to-recycle-dark-green flex items-center justify-center overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <motion.div
            animate={{ 
              background: [
                "linear-gradient(45deg, rgba(34, 197, 94, 0.3), rgba(21, 128, 61, 0.6))",
                "linear-gradient(135deg, rgba(21, 128, 61, 0.6), rgba(34, 197, 94, 0.3))",
                "linear-gradient(225deg, rgba(34, 197, 94, 0.3), rgba(21, 128, 61, 0.6))"
              ]
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="w-full h-full"
          />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-white px-4 z-10"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6">Smart Waste Features</h1>
          <p className="text-2xl md:text-3xl font-light max-w-4xl mx-auto mb-8">
            Transforming Africa's waste landscape through intelligent solutions
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/10 backdrop-blur-sm text-white px-12 py-6 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium text-lg"
          >
            Get Involved Today
          </motion.button>
        </motion.div>
      </div>

      {/* Problem Statement */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">The Problem</h2>
            <p className="text-2xl text-muted-foreground max-w-4xl mx-auto">
              Africa faces a waste crisis. With rapid urbanization and growing populations, 
              traditional waste management systems are overwhelmed, leading to environmental 
              degradation and health risks.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                stat: "70%",
                label: "of waste is uncollected in many African cities"
              },
              {
                stat: "80M",
                label: "tons of waste generated annually across Africa"
              },
              {
                stat: "45%",
                label: "increase in waste generation expected by 2030"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center bg-white rounded-2xl p-8 shadow-[var(--shadow-large)]"
              >
                <div className="text-4xl font-bold text-recycle-green mb-2">{item.stat}</div>
                <p className="text-muted-foreground">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Solution */}
      <div className="bg-muted/30 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">Our Solution</h2>
            <p className="text-2xl text-muted-foreground max-w-4xl mx-auto">
              RecycleSmart brings technology-driven efficiency to waste management, 
              creating cleaner communities and sustainable futures.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stakeholders */}
      <div className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">Who We Serve</h2>
            <p className="text-xl text-muted-foreground">
              Tailored solutions for every stakeholder in the waste ecosystem
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stakeholders.map((stakeholder, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 text-center shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-300 group cursor-pointer"
                onClick={() => window.location.href = stakeholder.link}
              >
                <div className="text-recycle-green mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {stakeholder.icon}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {stakeholder.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {stakeholder.description}
                </p>
                <div className="text-recycle-green font-medium group-hover:text-recycle-goldfish transition-colors">
                  Learn More →
                </div>
              </motion.div>
            ))}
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
            <h2 className="text-5xl font-bold text-white mb-6">Ready to Transform Waste Management?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join the movement towards cleaner, smarter Africa. Every pickup makes a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium"
              >
                Book Pickup
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
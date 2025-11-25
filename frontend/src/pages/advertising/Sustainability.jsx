import { motion } from "framer-motion";
import { Leaf, TrendingUp, Users, Globe, Heart, Target } from "lucide-react";

const Sustainability = () => {
  const impactStats = [
    {
      icon: <Leaf className="w-8 h-8" />,
      number: "15,000",
      label: "Tons CO₂ Saved",
      description: "Carbon emissions prevented through smart waste management"
    },
    {
      icon: <Users className="w-8 h-8" />,
      number: "1,200",
      label: "Jobs Created",
      description: "Direct employment opportunities in waste collection and processing"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      number: "12",
      label: "Cities Served",
      description: "Growing network across African urban centers"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      number: "85%",
      label: "Recycling Rate",
      description: "Of collected waste successfully diverted from landfills"
    }
  ];

  const partnerships = [
    {
      name: "African Development Bank",
      type: "Financial Partner",
      contribution: "Funding for technology infrastructure across 5 countries"
    },
    {
      name: "UN Environment Programme",
      type: "Technical Partner",
      contribution: "Best practices guidance and environmental impact assessment"
    },
    {
      name: "Lagos State Government",
      type: "Municipal Partner",
      contribution: "Pilot program covering 2 million residents"
    },
    {
      name: "Green Africa Foundation",
      type: "NGO Partner",
      contribution: "Community education and awareness programs"
    }
  ];

  const futurePlans = [
    {
      year: "2025",
      milestone: "50 Cities",
      description: "Expand to 50 African cities with population-based scaling"
    },
    {
      year: "2026",
      milestone: "Carbon Neutral",
      description: "Achieve complete carbon neutrality across all operations"
    },
    {
      year: "2027",
      milestone: "5,000 Jobs",
      description: "Create 5,000 direct and indirect employment opportunities"
    },
    {
      year: "2030",
      milestone: "Continental Scale",
      description: "Serve 100 million Africans with smart waste solutions"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section with Video Background */}
      <div className="relative h-screen bg-gradient-to-r from-recycle-green to-recycle-dark-green overflow-hidden">
        {/* Animated recycling icons */}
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
            className="absolute top-10 left-10 text-white/20 text-6xl"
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
            className="absolute top-20 right-20 text-white/20 text-4xl"
          >
            🌱
          </motion.div>
          <motion.div
            animate={{ 
              x: [-100, 100, -100],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute bottom-20 left-1/4 text-white/20 text-5xl"
          >
            🌍
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative h-full flex items-center justify-center text-center text-white px-4 z-10"
        >
          <div>
            <h1 className="text-6xl md:text-7xl font-bold mb-6">Impact & Sustainability</h1>
            <p className="text-2xl md:text-3xl font-light max-w-4xl mx-auto mb-8">
              Building Africa's sustainable future, one pickup at a time
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-sm text-white px-12 py-6 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium text-lg"
            >
              Support Our Mission
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Impact Statistics */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">Our Impact So Far</h2>
            <p className="text-xl text-muted-foreground">
              Measurable results across environmental and social dimensions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 text-center shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-300"
              >
                <div className="text-recycle-green mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  className="text-4xl font-bold text-foreground mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-lg font-semibold text-recycle-green mb-2">
                  {stat.label}
                </div>
                <p className="text-sm text-muted-foreground">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Community Partnerships */}
      <div className="bg-muted/30 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Strategic Partnerships</h2>
            <p className="text-xl text-muted-foreground">
              Collaborating with leading organizations to amplify our impact
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {partnerships.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-[var(--shadow-large)]"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{partner.name}</h3>
                    <span className="inline-block bg-recycle-light-green text-recycle-green px-3 py-1 rounded-full text-sm font-medium mt-2">
                      {partner.type}
                    </span>
                  </div>
                  <Heart className="w-6 h-6 text-recycle-goldfish" />
                </div>
                <p className="text-muted-foreground">{partner.contribution}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Future Plans */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Scaling for the Future</h2>
            <p className="text-xl text-muted-foreground">
              Our roadmap to continental impact by 2030
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-recycle-green hidden lg:block"></div>

            <div className="space-y-12">
              {futurePlans.map((plan, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } flex-col lg:space-x-8 space-y-4 lg:space-y-0`}
                >
                  <div className={`w-full lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-[var(--shadow-large)]">
                      <div className="flex items-center mb-3">
                        <Target className="w-6 h-6 text-recycle-green mr-3" />
                        <span className="text-2xl font-bold text-recycle-green">{plan.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{plan.milestone}</h3>
                      <p className="text-muted-foreground">{plan.description}</p>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="relative hidden lg:block">
                    <div className="w-4 h-4 bg-recycle-green rounded-full border-4 border-white shadow-lg"></div>
                  </div>

                  <div className="w-full lg:w-1/2"></div>
                </motion.div>
              ))}
            </div>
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
            <h2 className="text-5xl font-bold text-white mb-6">Join Our Sustainable Future</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Be part of Africa's largest environmental transformation. Every action counts 
              towards a cleaner, healthier continent for future generations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium"
              >
                Become a Partner
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium"
              >
                Support Our Mission
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Sustainability;
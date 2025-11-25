import { motion } from "framer-motion";
import { Smartphone, Globe, TrendingUp, Users, Shield, Zap } from "lucide-react";

const AboutRecycleSmartSection = () => {
  const features = [
    {
      icon: Smartphone,
      title: "Mobile-First Platform",
      description: "Works on low-end devices with 2G/3G networks",
      color: "text-recycle-green"
    },
    {
      icon: Globe,
      title: "City-Wide Integration",
      description: "Connects households, SMEs, and city councils",
      color: "text-recycle-goldfish"
    },
    {
      icon: TrendingUp,
      title: "Climate Impact",
      description: "Measurable CO₂ reduction and environmental data",
      color: "text-recycle-green"
    },
    {
      icon: Users,
      title: "Community-First",
      description: "Creating jobs for local youth and communities",
      color: "text-recycle-goldfish"
    },
    {
      icon: Shield,
      title: "Compliance Ready",
      description: "Help businesses meet environmental standards",
      color: "text-recycle-green"
    },
    {
      icon: Zap,
      title: "Real-Time Tracking",
      description: "Live updates, notifications, and dashboards",
      color: "text-recycle-goldfish"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background via-secondary/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title text-recycle-green">About RecycleSmart Africa</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-recycle-green to-recycle-goldfish mx-auto mb-8 rounded-full"></div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Paragraph 1 - Introduction */}
            <div className="bg-card rounded-2xl p-8 shadow-[var(--shadow-large)] border border-border">
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-3 h-3 bg-recycle-green rounded-full mt-2 flex-shrink-0"></div>
                <h3 className="text-xl font-bold text-recycle-green">Transforming Waste Management</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                RecycleSmart Africa is a mobile-first platform built to transform how waste is collected, tracked, and recycled across African cities. From households to SMEs, our solution empowers users to schedule pickups with just a few clicks, track trucks in real time, and contribute to a greener environment. With powerful integrations to city councils and recycling companies, we make waste management smarter, faster, and more sustainable.
              </p>
            </div>

            {/* Paragraph 2 - Why It Matters */}
            <div className="bg-card rounded-2xl p-8 shadow-[var(--shadow-large)] border border-border">
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-3 h-3 bg-recycle-goldfish rounded-full mt-2 flex-shrink-0"></div>
                <h3 className="text-xl font-bold text-recycle-goldfish">Why It Matters</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Urban areas in Africa face growing challenges of overflowing dumpsites, poor coordination, and missed recycling opportunities. RecycleSmart tackles these problems head-on by combining modern technology with a community-first approach. Families enjoy cleaner neighborhoods, businesses meet compliance standards, and governments access reliable climate data. By turning waste into opportunity, we are reducing CO₂ emissions and creating jobs for local youth.
              </p>
            </div>

            {/* Paragraph 3 - Our Promise */}
            <div className="bg-card rounded-2xl p-8 shadow-[var(--shadow-large)] border border-border">
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-3 h-3 bg-recycle-green rounded-full mt-2 flex-shrink-0"></div>
                <h3 className="text-xl font-bold text-recycle-green">Our Promise</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Our platform is designed to be lightweight, affordable, and inclusive — working even on low-end devices with 2G/3G networks. With interactive dashboards, SMS/email notifications, and climate reporting tools, RecycleSmart ensures that every pickup contributes to measurable environmental impact. Whether you're a household, a business, or a city council, we give you the tools to make waste management efficient and to build a cleaner, smarter Africa.
              </p>
            </div>
          </motion.div>

          {/* Right Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-xl p-6 shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-large)] transition-all duration-300 border border-border group hover:scale-105"
              >
                <div className={`w-12 h-12 ${feature.color} bg-gray-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-50 transition-colors`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h4 className="font-semibold text-foreground mb-2 text-sm">{feature.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutRecycleSmartSection;
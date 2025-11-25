import { motion } from "framer-motion";
import { Recycle, Calendar, FileText, DollarSign, Shield, TrendingUp, Leaf, Truck } from "lucide-react";

const RecyclerAds = () => {
  const benefits = [
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Bulk Processing Scheduling",
      description: "Tailored collection schedules for recycling facilities and processing plants"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Processing Reports",
      description: "Detailed reports on material recovery rates and processing efficiency"
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Revenue Optimization",
      description: "Maximize profits from recyclable materials with our efficient processing system"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Compliance Support",
      description: "Meet environmental regulations with automated compliance reporting"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Performance Analytics",
      description: "Track processing metrics and optimize operations for better outcomes"
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Environmental Impact",
      description: "Measure and report your positive environmental contributions"
    }
  ];

  const features = [
    {
      title: "Material Sorting & Processing",
      description: "Advanced sorting capabilities for different types of recyclable materials",
      icon: <Recycle className="w-6 h-6" />
    },
    {
      title: "Bulk Collection Management",
      description: "Efficient collection and transportation of large volumes of waste",
      icon: <Truck className="w-6 h-6" />
    },
    {
      title: "Processing Analytics",
      description: "Real-time insights into processing efficiency and material recovery",
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      title: "Compliance Reporting",
      description: "Automated reports for environmental regulations and audits",
      icon: <FileText className="w-6 h-6" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-recycle-green/10 rounded-full mb-6">
              <Recycle className="w-10 h-10 text-recycle-green" />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              <span className="text-recycle-green">Recycling Companies</span><br />
              Transform Waste into Wealth
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Join Africa's leading waste processing network. Turn recyclable materials into profitable resources with our comprehensive recycling platform.
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="px-8 py-4 bg-recycle-green text-white rounded-lg font-semibold hover:bg-recycle-green/90 transition-colors">
                Start Processing
              </button>
              <button className="px-8 py-4 border-2 border-recycle-green text-recycle-green rounded-lg font-semibold hover:bg-recycle-green hover:text-white transition-colors">
                View Demo
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Recycling Companies Choose Us
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions designed specifically for waste processing and recycling operations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-recycle-green mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Advanced Processing Capabilities
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our platform provides recycling companies with cutting-edge tools for efficient waste processing, material recovery, and revenue optimization.
              </p>
              
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-recycle-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="text-recycle-green">
                        {feature.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-recycle-green/10 to-recycle-goldfish/10 rounded-2xl p-8">
                <div className="text-center">
                  <Recycle className="w-16 h-16 text-recycle-green mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Processing Dashboard
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Monitor your recycling operations in real-time
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-2xl font-bold text-recycle-green">98%</div>
                      <div className="text-sm text-muted-foreground">Processing Rate</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-2xl font-bold text-recycle-green">5.2T</div>
                      <div className="text-sm text-muted-foreground">Daily Capacity</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-2xl font-bold text-recycle-green">85%</div>
                      <div className="text-sm text-muted-foreground">Material Recovery</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-2xl font-bold text-recycle-green">$2.4K</div>
                      <div className="text-sm text-muted-foreground">Daily Revenue</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See how recycling companies are transforming their operations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="text-recycle-green mb-4">
                <Recycle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                EcoRecycle Kenya
              </h3>
              <p className="text-muted-foreground mb-4">
                "Increased our processing efficiency by 40% and reduced operational costs by 25% within the first 3 months."
              </p>
              <div className="text-sm text-recycle-green font-semibold">
                +40% Efficiency
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="text-recycle-green mb-4">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                GreenTech Nigeria
              </h3>
              <p className="text-muted-foreground mb-4">
                "The compliance reporting features saved us 15 hours per week and helped us pass all environmental audits."
              </p>
              <div className="text-sm text-recycle-green font-semibold">
                15hrs/week saved
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <div className="text-recycle-green mb-4">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                WasteWise Ghana
              </h3>
              <p className="text-muted-foreground mb-4">
                "Our revenue increased by 60% through better material sorting and processing optimization."
              </p>
              <div className="text-sm text-recycle-green font-semibold">
                +60% Revenue
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-recycle-green">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Optimize Your Recycling Operations?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join hundreds of recycling companies already using our platform to maximize efficiency and profits
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-recycle-green rounded-lg font-semibold hover:bg-white/90 transition-colors">
                Start Free Trial
              </button>
              <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-recycle-green transition-colors">
                Schedule Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default RecyclerAds;

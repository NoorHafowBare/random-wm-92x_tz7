import { motion } from "framer-motion";
import { Recycle, FileText, TrendingUp, Shield, Truck, Leaf } from "lucide-react";

const Recycler = () => {
  const benefits = [
    {
      icon: <Recycle className="w-8 h-8" />,
      title: "Waste Processing Services",
      description: "Professional waste collection and processing for recyclable materials"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Processing Reports",
      description: "Detailed reports on waste processing and recycling outcomes"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Revenue Generation",
      description: "Turn waste into profit through efficient recycling operations"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Compliance Support",
      description: "Meet environmental regulations with proper waste processing"
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Bulk Collection",
      description: "Large-scale waste collection for processing facilities"
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Environmental Impact",
      description: "Track and report your positive environmental contributions"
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
              <span className="text-recycle-green">Recycler</span> Services
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Professional waste processing and recycling services for companies that transform waste into valuable resources
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="px-8 py-4 bg-recycle-green text-primary-foreground rounded-lg font-semibold hover:bg-recycle-green/90 transition-colors">
                Get Started
              </button>
              <button className="px-8 py-4 border-2 border-recycle-green text-recycle-green rounded-lg font-semibold hover:bg-recycle-green hover:text-primary-foreground transition-colors">
                Learn More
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
              Why Choose Our Recycler Services?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive waste processing solutions designed for recycling companies and waste processors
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
                className="bg-card rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border"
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
                Advanced Waste Processing
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our platform provides recycling companies with the tools and services needed to efficiently process waste materials and maximize recycling outcomes.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-recycle-green/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Recycle className="w-4 h-4 text-recycle-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Material Sorting</h3>
                    <p className="text-muted-foreground">Automated sorting and categorization of recyclable materials</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-recycle-green/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <TrendingUp className="w-4 h-4 text-recycle-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Processing Analytics</h3>
                    <p className="text-muted-foreground">Real-time analytics on processing efficiency and material recovery rates</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-recycle-green/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <FileText className="w-4 h-4 text-recycle-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Compliance Reporting</h3>
                    <p className="text-muted-foreground">Automated reports for environmental compliance and regulatory requirements</p>
                  </div>
                </div>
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
                    Monitor your waste processing operations in real-time
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-2xl font-bold text-recycle-green">95%</div>
                      <div className="text-sm text-muted-foreground">Processing Rate</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-2xl font-bold text-recycle-green">2.5T</div>
                      <div className="text-sm text-muted-foreground">Daily Capacity</div>
                    </div>
                  </div>
                </div>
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
              Ready to Transform Waste into Wealth?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join our network of recycling companies and start processing waste more efficiently
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-card text-recycle-green rounded-lg font-semibold hover:bg-card/90 transition-colors border border-border">
                Start Processing
              </button>
              <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-recycle-green transition-colors">
                Contact Sales
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Recycler;

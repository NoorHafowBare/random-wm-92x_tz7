import { motion } from "framer-motion";
import { MapPin, BarChart3, Users, Shield, Zap, Globe } from "lucide-react";

const Councils = () => {
  const challenges = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Population Growth",
      description: "Rapid urbanization creating unprecedented waste volumes"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Infrastructure Gaps",
      description: "Outdated systems struggling with modern waste streams"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Data Deficiency",
      description: "Lack of real-time data for informed decision making"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Health Risks",
      description: "Public health concerns from inadequate waste management"
    }
  ];

  const solutions = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Smart Coordination",
      description: "AI-powered route optimization and resource allocation"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Real-time Dashboard",
      description: "Live monitoring of collection efficiency and city cleanliness"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Climate Reporting",
      description: "Comprehensive environmental impact tracking and reporting"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Citizen Engagement",
      description: "Digital platform connecting citizens with city services"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <div className="relative h-[70vh] bg-gradient-to-r from-recycle-green to-recycle-dark-green overflow-hidden">
        {/* City skyline silhouette animation */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-black/20"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative h-full flex items-center justify-center text-center text-white px-4"
        >
          <div>
            <MapPin className="w-20 h-20 mx-auto mb-6 text-white" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">For City Councils</h1>
            <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto mb-8">
              Transform your city's waste management with smart technology
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium"
            >
              Partner With Us
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Challenges */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Municipal Challenges</h2>
            <p className="text-xl text-muted-foreground">
              Modern cities face complex waste management challenges
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {challenges.map((challenge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 text-center shadow-[var(--shadow-large)]"
              >
                <div className="text-red-500 mb-4 flex justify-center">
                  {challenge.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {challenge.title}
                </h3>
                <p className="text-muted-foreground">
                  {challenge.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Solutions */}
      <div className="bg-muted/30 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Smart Solutions</h2>
            <p className="text-xl text-muted-foreground">
              Technology-driven approaches to modern waste management
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 text-center shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-300"
              >
                <div className="text-recycle-green mb-4 flex justify-center">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {solution.title}
                </h3>
                <p className="text-muted-foreground">
                  {solution.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Dashboard Demo */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold text-foreground">
                City-Wide Control Dashboard
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-green rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Real-time Monitoring</h4>
                    <p className="text-muted-foreground">Track all collection vehicles and completion rates across the city</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-green rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Predictive Analytics</h4>
                    <p className="text-muted-foreground">Forecast waste generation patterns and optimize resource allocation</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-green rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Performance Metrics</h4>
                    <p className="text-muted-foreground">Comprehensive KPIs for efficient city management</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-[var(--shadow-large)]"
            >
              <h4 className="text-xl font-bold text-foreground mb-6">City Performance Dashboard</h4>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-recycle-light-green rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-recycle-green">92%</div>
                  <div className="text-xs text-muted-foreground">Collection Rate</div>
                </div>
                <div className="bg-recycle-light-goldfish rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-recycle-goldfish">1,250</div>
                  <div className="text-xs text-muted-foreground">Tons/Day</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">45</div>
                  <div className="text-xs text-muted-foreground">Active Trucks</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">8.2</div>
                  <div className="text-xs text-muted-foreground">Avg Response (hrs)</div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>North District</span>
                    <span>95%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "95%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="bg-recycle-green h-2 rounded-full"
                    ></motion.div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>South District</span>
                    <span>88%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "88%" }}
                      transition={{ duration: 1, delay: 0.7 }}
                      className="bg-recycle-goldfish h-2 rounded-full"
                    ></motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ROI Section */}
      <div className="bg-muted/30 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-8">Partnership Benefits</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-[var(--shadow-medium)]">
                <div className="text-3xl font-bold text-recycle-green mb-2">30%</div>
                <div className="font-semibold text-foreground mb-2">Cost Reduction</div>
                <p className="text-sm text-muted-foreground">Average savings on waste management operations</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-[var(--shadow-medium)]">
                <div className="text-3xl font-bold text-recycle-green mb-2">85%</div>
                <div className="font-semibold text-foreground mb-2">Efficiency Gain</div>
                <p className="text-sm text-muted-foreground">Improvement in collection efficiency</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-[var(--shadow-medium)]">
                <div className="text-3xl font-bold text-recycle-green mb-2">95%</div>
                <div className="font-semibold text-foreground mb-2">Citizen Satisfaction</div>
                <p className="text-sm text-muted-foreground">Satisfaction rate in partner cities</p>
              </div>
            </div>
          </motion.div>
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
            <h2 className="text-4xl font-bold text-white mb-6">Transform Your City Today</h2>
            <p className="text-xl text-white/90 mb-8">
              Join progressive cities across Africa in revolutionizing waste management
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium"
            >
              Schedule Partnership Meeting
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Councils;
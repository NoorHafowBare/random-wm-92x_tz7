import { motion } from "framer-motion";
import { Clock, Smartphone, Calendar, CheckCircle } from "lucide-react";

const Household = () => {
  const features = [
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Flexible Scheduling",
      description: "Schedule pickups at your convenience - daily, weekly, or on-demand"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "SMS Alerts",
      description: "Get reminders and updates about your pickup schedule"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Real-time Tracking",
      description: "Track your waste collection truck in real-time"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Pickup History",
      description: "View your complete waste collection history and statistics"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-[url('/lovable-uploads/comunity_cleanup.jpg')] bg-cover bg-center flex items-center justify-center">
        <div className="absolute inset-0 bg-recycle-green/70"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-white px-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Household Pickups</h1>
          <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto">
            Smart waste collection at your doorstep
          </p>
        </motion.div>
      </div>

      {/* Features Grid */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose Our Service?</h2>
            <p className="text-xl text-muted-foreground">
              Convenient, reliable, and environmentally responsible
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 text-center shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-300 border border-border"
              >
                <div className="text-recycle-green mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-muted/30 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">
              Simple steps to cleaner homes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Schedule Pickup",
                description: "Use our app or website to schedule your waste pickup at a convenient time"
              },
              {
                step: "2",
                title: "Prepare Waste",
                description: "Sort your waste according to our guidelines and place it outside"
              },
              {
                step: "3",
                title: "Track & Confirm",
                description: "Track the collection truck and receive confirmation when pickup is complete"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-recycle-green text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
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
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of families making their homes cleaner and greener
            </p>
            <button className="bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground px-8 py-4 rounded-full border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all duration-200 font-medium mr-4">
              Book Pickup Now
            </button>
            <button className="bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground px-8 py-4 rounded-full border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all duration-200 font-medium">
              Learn More
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Household;
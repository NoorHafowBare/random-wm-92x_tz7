import { motion } from "framer-motion";
import { Home, Bell, Clock, Recycle, Star } from "lucide-react";

const Households = () => {
  const benefits = [
    {
      icon: <Home className="w-8 h-8" />,
      title: "Cleaner Home",
      description: "Regular pickups keep your home environment clean and healthy"
    },
    {
      icon: <Bell className="w-8 h-8" />,
      title: "Smart Reminders",
      description: "Never miss a pickup with our intelligent notification system"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Flexible Timing",
      description: "Schedule pickups that fit your family's routine"
    },
    {
      icon: <Recycle className="w-8 h-8" />,
      title: "Easy Recycling",
      description: "Simple sorting guidelines make recycling effortless"
    }
  ];

  const features = [
    {
      title: "SMS Alerts",
      description: "Get notified when your truck is 30, 15, and 5 minutes away"
    },
    {
      title: "Pickup History",
      description: "Track all your collections and see your environmental impact"
    },
    {
      title: "Family Dashboard",
      description: "Share progress with family members and set collection goals"
    }
  ];

  const testimonials = [
    {
      name: "Amina Hassan",
      location: "Lagos, Nigeria",
      comment: "RecycleSmart has made waste management so convenient for our family. The kids love tracking our environmental impact!",
      rating: 5
    },
    {
      name: "John Mwangi",
      location: "Nairobi, Kenya",
      comment: "No more overflowing bins or missed collections. The SMS alerts are a game-changer.",
      rating: 5
    },
    {
      name: "Fatou Diallo",
      location: "Dakar, Senegal",
      comment: "Finally, a waste service that actually shows up on time. Our neighborhood is so much cleaner now.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <div className="relative h-[70vh] bg-[url('/lovable-uploads/household.jpg')] bg-cover bg-center flex items-center justify-center">
        <div className="absolute inset-0 bg-recycle-green/70"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-white px-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">For Households</h1>
          <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto mb-8">
            Happy families with smart recycling solutions
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium"
          >
            Book Now
          </motion.button>
        </motion.div>
      </div>

      {/* Benefits */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Why Families Choose Us</h2>
            <p className="text-xl text-muted-foreground">
              Making waste management simple and stress-free for your family
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 text-center shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-300"
              >
                <div className="text-recycle-green mb-4 flex justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-muted/30 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-foreground mb-6">
                Family-Friendly Features
              </h3>
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-2 h-2 bg-recycle-green rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-[var(--shadow-large)]"
            >
              <h4 className="text-2xl font-bold text-foreground mb-6">Family Impact This Month</h4>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Waste Collected</span>
                  <span className="text-2xl font-bold text-recycle-green">45kg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">CO₂ Saved</span>
                  <span className="text-2xl font-bold text-recycle-green">12kg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Trees Equivalent</span>
                  <span className="text-2xl font-bold text-recycle-green">2</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-recycle-light-green rounded-lg">
                <p className="text-sm text-recycle-green">
                  🌟 Your family is in the top 20% of households for environmental impact this month!
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">What Families Say</h2>
            <p className="text-xl text-muted-foreground">
              Real feedback from families across Africa
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-[var(--shadow-large)]"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-recycle-goldfish fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "{testimonial.comment}"
                </p>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.location}</div>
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
            <h2 className="text-4xl font-bold text-white mb-6">Join Thousands of Happy Families</h2>
            <p className="text-xl text-white/90 mb-8">
              Start your journey towards a cleaner, greener home today
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium"
            >
              Book Your First Pickup
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Households;
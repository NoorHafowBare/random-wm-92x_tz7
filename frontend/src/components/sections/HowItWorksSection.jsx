import { motion } from "framer-motion";
import { Calendar, MapPin, Recycle } from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      icon: Calendar,
      title: "Book",
      description: "Schedule your waste pickup at your convenience through our smart booking system",
      color: "text-recycle-green",
      bgColor: "bg-recycle-light-green"
    },
    {
      icon: MapPin,
      title: "Track",
      description: "Monitor your pickup in real-time with GPS tracking and receive SMS notifications",
      color: "text-recycle-goldfish",
      bgColor: "bg-recycle-light-goldfish"
    },
    {
      icon: Recycle,
      title: "Recycle",
      description: "Your waste is processed sustainably while you receive detailed impact reports",
      color: "text-recycle-green",
      bgColor: "bg-recycle-light-green"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Simple, smart, and sustainable waste management in three easy steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative text-center group hover:scale-105 transition-transform duration-300"
            >
              <div className={`w-24 h-24 ${step.bgColor} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow`}>
                <step.icon className={`w-12 h-12 ${step.color}`} />
              </div>
              
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-recycle-goldfish text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                {index + 1}
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-4">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 -right-4 w-8 h-px bg-gradient-to-r from-recycle-green to-recycle-goldfish"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
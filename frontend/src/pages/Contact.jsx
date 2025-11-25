import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Globe, Clock, Users, Headphones, Building, Zap, Shield, Award, MessageCircle } from "lucide-react";
import { useEffect } from "react";

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const contactMethods = [
    {
      icon: Phone,
      title: "24/7 Support Hotline",
      value: "+1 (555) 123-WASTE",
      description: "Emergency and general inquiries",
      link: "tel:+15551234567",
      available: "24/7"
    },
    {
      icon: Mail,
      title: "Business Inquiries", 
      value: "business@waste2wealth.com",
      description: "Partnerships and enterprise solutions",
      link: "mailto:business@waste2wealth.com",
      available: "Response within 4 hours"
    },
    {
      icon: MessageCircle,
      title: "Customer Support",
      value: "support@waste2wealth.com",
      description: "Technical support and service questions",
      link: "mailto:support@waste2wealth.com",
      available: "Response within 2 hours"
    },
    {
      icon: Globe,
      title: "Live Chat",
      value: "waste2wealth.com/chat",
      description: "Instant messaging with our team",
      link: "https://waste2wealth.com/chat",
      available: "Mon-Fri, 8AM-8PM"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <div className="relative h-[70vh] bg-gradient-to-r from-recycle-green via-recycle-dark-green to-recycle-green flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            animate={{ 
              x: [0, 30, 0],
              y: [0, 20, 0],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl"
          />
          <motion.div
            animate={{ 
              x: [0, -20, 0],
              y: [0, 30, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-32 right-32 w-48 h-48 bg-white/10 rounded-full blur-xl"
          />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative text-center text-white px-4 max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
              Connect With Us
            </h1>
            <div className="text-2xl md:text-3xl font-light text-white/90 mb-8">
              Professional Waste Management Solutions
            </div>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl font-light max-w-4xl mx-auto mb-12 text-white/80 leading-relaxed"
          >
            Ready to transform your waste management strategy? Our expert team is available 24/7 
            to provide consultation, support, and tailored solutions for your organization
          </motion.p>
        </motion.div>
      </div>

      {/* Contact Methods */}
      <div className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">Get In Touch</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Multiple ways to connect with our expert team for immediate support and consultation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.title}
                href={method.link}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group block bg-card rounded-3xl p-8 shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-500 hover:-translate-y-2 border border-border"
              >
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-recycle-light-green rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <method.icon className="w-8 h-8 text-recycle-green" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-recycle-green transition-colors">
                      {method.title}
                    </h3>
                    <p className="text-xl font-semibold text-recycle-green mb-2">
                      {method.value}
                    </p>
                    <p className="text-muted-foreground mb-4">
                      {method.description}
                    </p>
                    <div className="text-sm font-medium text-recycle-green bg-recycle-light-green/20 px-3 py-1 rounded-full inline-block">
                      {method.available}
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Global Presence */}
      <div className="bg-card py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">Global Operations</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Serving communities worldwide with comprehensive waste management solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Building className="w-12 h-12" />,
                title: "Global Headquarters",
                location: "San Francisco, CA",
                description: "Innovation hub and strategic operations center",
                details: "1500+ employees worldwide"
              },
              {
                icon: <Users className="w-12 h-12" />,
                title: "Regional Offices",
                location: "25+ Countries",
                description: "Local expertise with global standards",
                details: "Coverage across 6 continents"
              },
              {
                icon: <Headphones className="w-12 h-12" />,
                title: "Support Centers",
                location: "24/7 Availability",
                description: "Round-the-clock customer support",
                details: "15+ languages supported"
              }
            ].map((office, index) => (
              <motion.div
                key={office.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-recycle-light-green rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-recycle-green">
                    {office.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{office.title}</h3>
                <div className="text-xl font-semibold text-recycle-green mb-3">{office.location}</div>
                <p className="text-muted-foreground mb-4">{office.description}</p>
                <div className="text-sm font-medium text-recycle-green bg-recycle-light-green/20 px-3 py-1 rounded-full inline-block">
                  {office.details}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Service Areas */}
      <div className="bg-gradient-to-br from-muted/50 to-background py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-foreground mb-6">Service Specializations</h2>
            <p className="text-xl text-muted-foreground">
              Expert teams dedicated to specific industry verticals and service areas
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { department: "Enterprise Solutions", contact: "enterprise@waste2wealth.com", focus: "Large-scale operations" },
              { department: "Healthcare Waste", contact: "healthcare@waste2wealth.com", focus: "Medical & pharma waste" },
              { department: "Smart Cities", contact: "cities@waste2wealth.com", focus: "Municipal partnerships" },
              { department: "Industrial Services", contact: "industrial@waste2wealth.com", focus: "Manufacturing waste" },
              { department: "Compliance & Audit", contact: "compliance@waste2wealth.com", focus: "Regulatory support" },
              { department: "Technology Support", contact: "tech@waste2wealth.com", focus: "Platform & IoT solutions" },
              { department: "Sustainability", contact: "green@waste2wealth.com", focus: "Carbon footprint reduction" },
              { department: "Emergency Response", contact: "emergency@waste2wealth.com", focus: "24/7 rapid response" }
            ].map((service, index) => (
              <motion.div
                key={service.department}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-2xl shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-large)] transition-all duration-300 group hover:-translate-y-1 border border-border"
              >
                <h3 className="font-bold text-foreground mb-2 group-hover:text-recycle-green transition-colors">
                  {service.department}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">{service.focus}</p>
                <a 
                  href={`mailto:${service.contact}`}
                  className="text-sm text-recycle-green font-medium hover:underline"
                >
                  {service.contact}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Support Promise */}
      <div className="bg-card py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold text-foreground mb-8">Our Support Promise</h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                { icon: <Clock className="w-8 h-8" />, title: "Rapid Response", description: "< 2 hour response time for urgent matters" },
                { icon: <Shield className="w-8 h-8" />, title: "Expert Support", description: "Certified waste management professionals" },
                { icon: <Award className="w-8 h-8" />, title: "Satisfaction Guarantee", description: "100% satisfaction or we make it right" }
              ].map((promise, index) => (
                <motion.div
                  key={promise.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center"
                >
                  <div className="w-16 h-16 bg-recycle-light-green rounded-full flex items-center justify-center mb-4">
                    <div className="text-recycle-green">
                      {promise.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{promise.title}</h3>
                  <p className="text-muted-foreground text-center">{promise.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-recycle-light-green/20 to-recycle-light-green/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Get Started?</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Our team is standing by to help you optimize your waste management strategy. 
                Choose the contact method that works best for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="tel:+15551234567"
                  className="bg-recycle-green text-white px-8 py-3 rounded-full font-semibold hover:bg-recycle-dark-green transition-colors duration-300"
                >
                  Call Now: +1 (555) 123-WASTE
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="mailto:business@waste2wealth.com"
                  className="border-2 border-recycle-green text-recycle-green px-8 py-3 rounded-full font-semibold hover:bg-recycle-green hover:text-primary-foreground transition-all duration-300"
                >
                  Email Business Team
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
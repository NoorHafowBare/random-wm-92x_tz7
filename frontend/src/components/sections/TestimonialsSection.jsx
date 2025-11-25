import { motion } from "framer-motion";
import { Star, Quote, MapPin, Heart } from "lucide-react";
import { useState } from "react";

const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Amina Hassan",
      role: "Restaurant Owner",
      location: "Lagos, Nigeria",
      image: "/lovable-uploads/1b8e6333-9245-4550-900a-faae6f6ea307.png",
      rating: 5,
      quote: "RecycleSmart transformed how we handle waste at our restaurant. The real-time tracking and scheduled pickups have made our operations so much cleaner and more efficient. Our customers notice the difference!",
      impact: "Reduced waste costs by 40%"
    },
    {
      id: 2,
      name: "David Ochieng",
      role: "Household User",
      location: "Nairobi, Kenya",
      image: "/lovable-uploads/225540ec-d7e2-4ed6-ba96-d442dfcf41b2.png",
      rating: 5,
      quote: "As a father of three, keeping our neighborhood clean is important to me. The SMS notifications ensure we never miss a pickup, and knowing we're contributing to CO₂ reduction makes it even better. Highly recommended!",
      impact: "Family of 5 served monthly"
    },
    {
      id: 3,
      name: "Sarah Mensah",
      role: "SME Owner",
      location: "Accra, Ghana",
      image: "/lovable-uploads/3f225644-275c-4fef-b1c0-162d7e0bd537.png",
      rating: 5,
      quote: "The compliance reports from RecycleSmart help our business meet environmental standards effortlessly. The climate data they provide is exactly what we need for our sustainability goals. Excellent service!",
      impact: "100% compliance achieved"
    },
    {
      id: 4,
      name: "Emmanuel Kone",
      role: "Community Leader",
      location: "Abidjan, Côte d'Ivoire",
      image: "/lovable-uploads/a48ed01f-cd3e-4e84-bcc8-8034ce82a4a8.png",
      rating: 5,
      quote: "RecycleSmart has brought our community together around environmental action. The job opportunities for our youth and the cleaner streets make this more than just waste collection - it's community development.",
      impact: "12 local jobs created"
    },
    {
      id: 5,
      name: "Fatou Diallo",
      role: "City Council Member",
      location: "Dakar, Senegal",
      image: "/lovable-uploads/a9c29c5a-2f7b-488a-9dc8-b2ff50b7145c.png",
      rating: 5,
      quote: "The dashboard and reporting tools give us unprecedented visibility into our city's waste management. RecycleSmart's technology helps us make data-driven decisions for better urban planning and environmental policy.",
      impact: "City-wide waste reduction 25%"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background via-secondary/20 to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-10 right-10 w-32 h-32 border-2 border-green-200 rounded-full opacity-30"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-20 w-24 h-24 border-2 border-yellow-200 rounded-full opacity-30"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title text-recycle-green">What Our Community Says</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From households to businesses, hear how RecycleSmart is making a difference across Africa
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-recycle-green to-recycle-goldfish mx-auto mt-6 rounded-full"></div>
        </motion.div>

        {/* Main Testimonial Display */}
        <motion.div
          key={activeTestimonial}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-card rounded-3xl shadow-[var(--shadow-extra-large)] p-12 mb-12 relative overflow-hidden border border-border"
        >
          {/* Quote Icon */}
          <div className="absolute top-8 right-8 opacity-10">
            <Quote className="w-24 h-24 text-recycle-green" />
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-center">
            {/* User Profile */}
            <div className="text-center lg:text-left">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative inline-block mb-6"
              >
                <img
                  src={testimonials[activeTestimonial].image}
                  alt={testimonials[activeTestimonial].name}
                  className="w-32 h-32 rounded-full object-cover mx-auto lg:mx-0 border-4 border-recycle-green shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-recycle-goldfish rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                </div>
              </motion.div>

              <h3 className="text-2xl font-bold text-foreground mb-2">
                {testimonials[activeTestimonial].name}
              </h3>
              <p className="text-recycle-green font-medium mb-2">
                {testimonials[activeTestimonial].role}
              </p>
              <div className="flex items-center justify-center lg:justify-start text-muted-foreground mb-4">
                <MapPin className="w-4 h-4 mr-2" />
                <span className="text-sm">{testimonials[activeTestimonial].location}</span>
              </div>

              {/* Rating */}
              <div className="flex justify-center lg:justify-start mb-4">
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Impact Badge */}
              <div className="inline-block bg-recycle-light-green text-recycle-green px-4 py-2 rounded-full text-sm font-medium">
                {testimonials[activeTestimonial].impact}
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="lg:col-span-2">
              <blockquote className="text-xl text-muted-foreground leading-relaxed italic mb-6">
                "{testimonials[activeTestimonial].quote}"
              </blockquote>
              
              {/* Additional Visual Elements */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-recycle-light-green rounded-full flex items-center justify-center">
                    <Quote className="w-6 h-6 text-recycle-green" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-recycle-green">Verified Review</div>
                    <div className="text-xs text-muted-foreground">RecycleSmart User</div>
                  </div>
                </div>
                
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-16 h-16 bg-gradient-to-br from-recycle-green to-recycle-goldfish rounded-full flex items-center justify-center opacity-20"
                >
                  <Heart className="w-8 h-8 text-primary-foreground" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Navigation */}
        <div className="flex justify-center space-x-4 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.button
              key={testimonial.id}
              onClick={() => setActiveTestimonial(index)}
              className={`relative overflow-hidden rounded-full transition-all duration-300 ${
                index === activeTestimonial
                  ? "ring-4 ring-recycle-green ring-opacity-50 scale-110"
                  : "hover:scale-105"
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-16 h-16 object-cover"
              />
              {index === activeTestimonial && (
                <motion.div
                  className="absolute inset-0 bg-recycle-green/20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          <div className="text-center bg-card rounded-xl p-6 shadow-[var(--shadow-medium)] border border-border">
            <div className="text-3xl font-bold text-recycle-green mb-2">4.9/5</div>
            <div className="text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center bg-card rounded-xl p-6 shadow-[var(--shadow-medium)] border border-border">
            <div className="text-3xl font-bold text-recycle-goldfish mb-2">5,000+</div>
            <div className="text-muted-foreground">Happy Customers</div>
          </div>
          <div className="text-center bg-card rounded-xl p-6 shadow-[var(--shadow-medium)] border border-border">
            <div className="text-3xl font-bold text-recycle-green mb-2">98%</div>
            <div className="text-muted-foreground">Would Recommend</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
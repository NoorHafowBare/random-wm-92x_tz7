import { motion } from "framer-motion";
import { Shield, Heart, Users, Target, Lightbulb, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const MissionHighlights = () => {
  const highlights = [
    {
      icon: Shield,
      title: "Protection & Advocacy",
      description: "Defending the rights of minorities and marginalized communities through legal advocacy and awareness campaigns.",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: Heart,
      title: "Humanitarian Support",
      description: "Providing emergency relief, healthcare, and essential services to vulnerable populations in crisis situations.",
      color: "text-red-600",
      bgColor: "bg-red-50"
    },
    {
      icon: Users,
      title: "Community Empowerment",
      description: "Building local capacity through training, education, and sustainable development initiatives.",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: Target,
      title: "Livelihood Programs",
      description: "Creating economic opportunities and skill development programs for sustainable income generation.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: Lightbulb,
      title: "Innovation & Research",
      description: "Developing evidence-based solutions and innovative approaches to address complex social challenges.",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50"
    },
    {
      icon: Globe,
      title: "Partnership & Collaboration",
      description: "Working with local and international partners to maximize impact and create lasting change.",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Our Mission in Action</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            CMME works across multiple sectors to create comprehensive solutions 
            that address the root causes of marginalization and promote inclusive development.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => {
            const IconComponent = highlight.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-card rounded-2xl p-8 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all duration-300 card-hover border border-border">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`w-16 h-16 ${highlight.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent className={`w-8 h-8 ${highlight.color}`} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {highlight.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {highlight.description}
                  </p>

                  {/* Learn More Link */}
                  <Link
                    to="/thematic-areas"
                    className="inline-flex items-center text-primary hover:text-accent font-medium transition-colors group"
                  >
                    Learn More
                    <motion.span
                      className="ml-2"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      →
                    </motion.span>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-cmme-light-blue to-cmme-light-orange rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              Ready to Make a Difference?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our mission to empower marginalized communities and create lasting positive change in Somalia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/get-involved" className="btn-primary">
                Get Involved
              </Link>
              <Link to="/programs" className="btn-accent">
                View Our Programs
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionHighlights;
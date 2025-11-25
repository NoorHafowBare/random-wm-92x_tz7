import { motion } from "framer-motion";
import { Shield, Users, Scale, Heart, BookOpen, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";

const ThematicAreas = () => {
  const thematicAreas = [
    {
      id: "minority-rights",
      title: "Minority Rights",
      icon: Scale,
      description: "Advocating for the fundamental rights and freedoms of minority communities across Somalia.",
      keyActivities: [
        "Legal advocacy and rights protection",
        "Awareness campaigns on minority rights",
        "Capacity building for community leaders",
        "Policy advocacy and reform initiatives"
      ],
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      gradientFrom: "from-blue-500",
      gradientTo: "to-blue-600"
    },
    {
      id: "protection",
      title: "Protection",
      icon: Shield,
      description: "Ensuring the safety and security of vulnerable populations through comprehensive protection programs.",
      keyActivities: [
        "Emergency response and humanitarian aid",
        "Child protection services",
        "GBV prevention and response",
        "Conflict resolution and mediation"
      ],
      color: "text-red-600",
      bgColor: "bg-red-50",
      gradientFrom: "from-red-500",
      gradientTo: "to-red-600"
    },
    {
      id: "livelihoods",
      title: "Livelihoods",
      icon: Users,
      description: "Creating sustainable economic opportunities and building resilient livelihoods for marginalized communities.",
      keyActivities: [
        "Skills training and capacity building",
        "Microfinance and business support",
        "Agricultural development programs",
        "Youth employment initiatives"
      ],
      color: "text-green-600",
      bgColor: "bg-green-50",
      gradientFrom: "from-green-500",
      gradientTo: "to-green-600"
    },
    {
      id: "wash",
      title: "WASH",
      icon: Heart,
      description: "Improving access to clean water, sanitation, and hygiene services in underserved communities.",
      keyActivities: [
        "Water system construction and rehabilitation",
        "Sanitation facility development",
        "Hygiene education and promotion",
        "Community-led WASH initiatives"
      ],
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
      gradientFrom: "from-cyan-500",
      gradientTo: "to-cyan-600"
    },
    {
      id: "education",
      title: "Education",
      icon: BookOpen,
      description: "Promoting inclusive education and lifelong learning opportunities for all community members.",
      keyActivities: [
        "School infrastructure development",
        "Teacher training and capacity building",
        "Adult literacy programs",
        "Educational material development"
      ],
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      gradientFrom: "from-purple-500",
      gradientTo: "to-purple-600"
    },
    {
      id: "health",
      title: "Health",
      icon: Stethoscope,
      description: "Enhancing healthcare access and promoting healthy communities through integrated health programs.",
      keyActivities: [
        "Primary healthcare service delivery",
        "Community health worker training",
        "Health awareness and education",
        "Maternal and child health programs"
      ],
      color: "text-pink-600",
      bgColor: "bg-pink-50",
      gradientFrom: "from-pink-500",
      gradientTo: "to-pink-600"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cmme-blue to-cmme-blue/90 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Thematic Areas</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive programs addressing the multifaceted challenges faced 
              by marginalized communities across Somalia
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-6">Our Focus Areas</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              CMME works across six key thematic areas to create holistic solutions 
              that address the root causes of marginalization and promote sustainable development.
            </p>
          </motion.div>

          {/* Thematic Areas Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {thematicAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <motion.div
                  key={area.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-soft)] card-hover group"
                >
                  {/* Header */}
                  <div className={`bg-gradient-to-r ${area.gradientFrom} ${area.gradientTo} p-6 text-white`}>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4"
                    >
                      <IconComponent className="w-8 h-8" />
                    </motion.div>
                    <h3 className="text-2xl font-bold">{area.title}</h3>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {area.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-primary mb-3">Key Activities:</h4>
                      <ul className="space-y-2">
                        {area.keyActivities.map((activity, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <div className={`w-2 h-2 ${area.bgColor} rounded-full mt-2 flex-shrink-0`}></div>
                            <span className="text-sm text-muted-foreground">{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={`/thematic-areas/${area.id}`}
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
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-20 text-center"
          >
            <div className="bg-gradient-to-r from-cmme-light-blue via-white to-cmme-light-orange rounded-3xl p-12">
              <h3 className="text-3xl font-bold text-primary mb-6">
                Integrated Approach for Maximum Impact
              </h3>
              <p className="text-lg text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
                Our thematic areas work together to create comprehensive solutions that 
                address multiple dimensions of marginalization. By integrating our approaches, 
                we ensure sustainable and transformative change for the communities we serve.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/programs" className="btn-primary">
                  View Our Programs
                </Link>
                <Link to="/get-involved" className="btn-accent">
                  Get Involved
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ThematicAreas;
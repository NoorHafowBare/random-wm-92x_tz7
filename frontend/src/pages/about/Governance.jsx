import { motion } from "framer-motion";
import { Crown, Users, Award, Eye, MessageSquare, Shield } from "lucide-react";

const Governance = () => {
  const governanceStructure = [
    {
      title: "Board of Directors",
      icon: Crown,
      members: "7 Members",
      description: "Provides strategic oversight, policy direction, and ensures organizational accountability.",
      responsibilities: [
        "Strategic planning and organizational direction",
        "Financial oversight and resource allocation",
        "Risk management and compliance",
        "Executive Director performance evaluation",
        "Policy development and approval"
      ],
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      title: "Executive Management",
      icon: Users,
      members: "5 Senior Leaders",
      description: "Responsible for day-to-day operations, program implementation, and organizational management.",
      responsibilities: [
        "Program planning and implementation",
        "Staff management and development",
        "Financial management and reporting",
        "Partnership development and maintenance",
        "Operational efficiency and quality assurance"
      ],
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Advisory Council",
      icon: MessageSquare,
      members: "12 Community Representatives",
      description: "Community leaders and technical experts providing guidance and ensuring community relevance.",
      responsibilities: [
        "Community needs assessment and feedback",
        "Cultural sensitivity and appropriateness review",
        "Program design input and recommendations",
        "Community liaison and advocacy",
        "Local knowledge and expertise sharing"
      ],
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      title: "Program Committees",
      icon: Award,
      members: "6 Specialized Teams",
      description: "Sector-specific teams implementing targeted programs and ensuring quality delivery.",
      responsibilities: [
        "Thematic program implementation",
        "Beneficiary identification and support",
        "Monitoring and evaluation activities",
        "Community engagement and mobilization",
        "Technical expertise and innovation"
      ],
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    }
  ];

  const principles = [
    {
      icon: Shield,
      title: "Transparency",
      description: "Open communication, accessible information, and clear decision-making processes"
    },
    {
      icon: Eye,
      title: "Accountability",
      description: "Responsible stewardship of resources and measurable impact on communities"
    },
    {
      icon: Users,
      title: "Participation",
      description: "Inclusive governance with meaningful community and stakeholder engagement"
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Continuous improvement and high standards in all organizational activities"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Governance Structure</h1>
            <p className="text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto">
              Strong governance ensures accountability, transparency, and effective 
              decision-making in all our organizational activities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Governance Overview */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-6">Our Governance Framework</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              CMME operates under a multi-tiered governance structure that ensures 
              democratic decision-making, community participation, and organizational 
              effectiveness at all levels.
            </p>
          </motion.div>

          {/* Governance Structure */}
          <div className="space-y-8 mb-20">
            {governanceStructure.map((structure, index) => {
              const IconComponent = structure.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-medium)]"
                >
                  <div className="p-8">
                    <div className="flex items-start space-x-6">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className={`${structure.bgColor} p-4 rounded-2xl flex-shrink-0`}
                      >
                        <IconComponent className={`w-10 h-10 ${structure.color}`} />
                      </motion.div>
                      
                      <div className="flex-1">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold text-primary mb-2">{structure.title}</h3>
                            <p className="text-accent font-medium mb-3">{structure.members}</p>
                          </div>
                        </div>
                        
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {structure.description}
                        </p>
                        
                        <div>
                          <h4 className="font-semibold text-primary mb-3">Key Responsibilities:</h4>
                          <ul className="grid md:grid-cols-2 gap-2">
                            {structure.responsibilities.map((responsibility, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <div className={`w-2 h-2 ${structure.bgColor} rounded-full mt-2 flex-shrink-0`}></div>
                                <span className="text-sm text-muted-foreground">{responsibility}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Governance Principles */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h2 className="section-title text-center mb-12">Governance Principles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {principles.map((principle, index) => {
                const IconComponent = principle.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                    className="text-center group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="w-20 h-20 bg-cmme-light-blue rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-cmme-light-orange transition-colors duration-300"
                    >
                      <IconComponent className="w-10 h-10 text-cmme-blue group-hover:text-cmme-orange transition-colors duration-300" />
                    </motion.div>
                    <h3 className="text-lg font-semibold text-primary mb-3">{principle.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{principle.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Commitment Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-gradient-to-r from-cmme-blue to-purple-600 text-white rounded-3xl p-12 text-center"
          >
            <h3 className="text-3xl font-bold mb-6">Our Commitment to Good Governance</h3>
            <p className="text-lg opacity-90 mb-8 max-w-4xl mx-auto leading-relaxed">
              CMME is committed to maintaining the highest standards of governance, 
              ensuring that our organizational structure serves the best interests of 
              the communities we work with and the donors who support our mission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-cmme-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                View Annual Reports
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-cmme-blue transition-colors"
              >
                Contact Governance
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Governance;
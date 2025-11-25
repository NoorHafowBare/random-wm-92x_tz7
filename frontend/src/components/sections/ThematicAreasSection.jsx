import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Users, Briefcase, Droplets, GraduationCap, Heart } from "lucide-react";

const ThematicAreasSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const thematicAreas = [
    {
      id: "minority-rights",
      icon: Shield,
      title: "Minority Rights",
      description: "Advocating for the fundamental rights and dignity of minority communities through policy engagement and legal support.",
      color: "bg-blue-500",
      lightColor: "bg-blue-100",
      achievements: ["Legal framework advocacy", "Rights awareness campaigns", "Policy recommendations"]
    },
    {
      id: "protection",
      icon: Users,
      title: "Protection",
      description: "Providing comprehensive protection services including case management, psychosocial support, and emergency assistance.",
      color: "bg-green-500",
      lightColor: "bg-green-100",
      achievements: ["Individual case support", "Community protection mechanisms", "Emergency response"]
    },
    {
      id: "livelihoods",
      icon: Briefcase,
      title: "Livelihoods",
      description: "Creating sustainable economic opportunities through skills training, microfinance, and business development support.",
      color: "bg-orange-500",
      lightColor: "bg-orange-100",
      achievements: ["Vocational training programs", "Microfinance initiatives", "Business mentorship"]
    },
    {
      id: "wash",
      icon: Droplets,
      title: "WASH",
      description: "Improving access to clean water, sanitation, and hygiene facilities in marginalized communities.",
      color: "bg-cyan-500",
      lightColor: "bg-cyan-100",
      achievements: ["Water system rehabilitation", "Hygiene education", "Sanitation infrastructure"]
    },
    {
      id: "education",
      icon: GraduationCap,
      title: "Education",
      description: "Enhancing educational opportunities through scholarship programs, school infrastructure, and alternative learning.",
      color: "bg-purple-500",
      lightColor: "bg-purple-100",
      achievements: ["Scholarship programs", "School construction", "Adult literacy classes"]
    },
    {
      id: "health",
      icon: Heart,
      title: "Health",
      description: "Improving health outcomes through mobile clinics, health education, and maternal and child health programs.",
      color: "bg-red-500",
      lightColor: "bg-red-100",
      achievements: ["Mobile health clinics", "Health education", "Maternal care programs"]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-6">Our Thematic Areas</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Six focused program areas that address the most critical needs of marginalized communities
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {thematicAreas.map((area, index) => {
            const IconComponent = area.icon;
            return (
              <motion.div
                key={area.id}
                id={area.id}
                ref={index === 0 ? ref : undefined}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-8 card-hover group"
              >
                <div className="flex items-start space-x-6">
                  <div className={`${area.color} p-4 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-primary mb-4">{area.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{area.description}</p>
                    
                    <div className="space-y-3">
                      <h4 className="font-semibold text-primary">Key Activities:</h4>
                      <div className="grid gap-2">
                        {area.achievements.map((achievement, achievementIndex) => (
                          <motion.div
                            key={achievementIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 + achievementIndex * 0.1 }}
                            className={`${area.lightColor} rounded-lg p-3 flex items-center`}
                          >
                            <div className={`w-2 h-2 ${area.color} rounded-full mr-3`}></div>
                            <span className="text-sm font-medium">{achievement}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Impact Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 bg-gradient-to-r from-cmme-blue to-cmme-blue/90 text-white rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-center mb-8">Our Cumulative Impact</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: "15,000+", label: "Beneficiaries Reached" },
              { number: "2,500+", label: "Youth Trained" },
              { number: "1,200+", label: "Families Supported" },
              { number: "50+", label: "Communities Served" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-sm text-blue-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ThematicAreasSection;
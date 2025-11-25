import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, User, Crown, Shield } from "lucide-react";

const GovernanceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="governance" ref={ref} className="py-20 bg-gradient-to-br from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-6">Governance Structure</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our transparent and accountable governance ensures effective leadership and community representation
          </p>
        </motion.div>

        {/* Organizational Chart */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <div className="bg-card border border-border rounded-2xl p-8 shadow-[var(--shadow-medium)]">
            <h3 className="text-2xl font-bold text-center text-primary mb-12">Organizational Structure</h3>
            
            {/* Board of Directors */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="inline-block bg-cmme-blue text-white rounded-xl p-6 mb-4"
              >
                <Crown className="w-8 h-8 mx-auto mb-2" />
                <h4 className="text-lg font-semibold">Board of Directors</h4>
                <p className="text-sm text-blue-100">7 Members</p>
              </motion.div>
            </div>

            {/* Management Level */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                { title: "Executive Director", icon: User, color: "bg-cmme-orange" },
                { title: "Program Director", icon: Users, color: "bg-green-500" },
                { title: "Operations Manager", icon: Shield, color: "bg-purple-500" }
              ].map((position, index) => {
                const IconComponent = position.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    className={`${position.color} text-white rounded-lg p-4 text-center`}
                  >
                    <IconComponent className="w-6 h-6 mx-auto mb-2" />
                    <h5 className="font-semibold">{position.title}</h5>
                  </motion.div>
                );
              })}
            </div>

            {/* Departments */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                "Protection & Advocacy",
                "Livelihoods & Development",
                "Finance & Administration",
                "Monitoring & Evaluation"
              ].map((dept, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="bg-muted rounded-lg p-3 text-center"
                >
                  <p className="text-sm font-medium text-primary">{dept}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Board Members */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-center text-primary mb-12">Board of Directors</h3>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { name: "Dr. Amina Hassan", position: "Chairperson", background: "Human Rights Advocate" },
              { name: "Omar Yusuf Ali", position: "Vice-Chair", background: "Development Expert" },
              { name: "Fatima Mohamed", position: "Secretary", background: "Legal Advisor" },
              { name: "Ahmed Abdi", position: "Treasurer", background: "Financial Specialist" },
              { name: "Khadija Ibrahim", position: "Member", background: "Community Leader" },
              { name: "Hussein Ali", position: "Member", background: "Program Specialist" },
              { name: "Mariam Osman", position: "Member", background: "Advocacy Expert" }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 text-center card-hover"
              >
                <div className="w-16 h-16 bg-cmme-light-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-cmme-blue" />
                </div>
                <h4 className="text-lg font-semibold text-primary mb-1">{member.name}</h4>
                <p className="text-cmme-orange font-medium text-sm mb-2">{member.position}</p>
                <p className="text-xs text-muted-foreground">{member.background}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Governance Principles */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white rounded-2xl p-8 border border-border"
        >
          <h3 className="text-2xl font-bold text-center text-primary mb-8">Governance Principles</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Transparency",
                description: "Open communication and clear reporting to all stakeholders"
              },
              {
                title: "Accountability",
                description: "Responsible stewardship of resources and clear oversight"
              },
              {
                title: "Participation",
                description: "Inclusive decision-making with community representation"
              },
              {
                title: "Effectiveness",
                description: "Efficient operations focused on achieving our mission"
              }
            ].map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="text-center"
              >
                <div className="bg-cmme-light-orange p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 bg-cmme-orange rounded-full"></div>
                </div>
                <h4 className="text-lg font-semibold text-primary mb-3">{principle.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GovernanceSection;
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Handshake, Globe, Building2 } from "lucide-react";

const PartnershipsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="partnerships" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-6">Partner With Us</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We collaborate with diverse partners to maximize impact and create sustainable change
          </p>
        </motion.div>

        <div className="space-y-16">
          {/* Partnership Types */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-center text-primary mb-12">Types of Partnerships</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Globe,
                  title: "International Organizations",
                  description: "Collaborating with UN agencies and international NGOs for larger impact",
                  examples: ["UNHCR", "UNICEF", "World Food Programme", "Save the Children"]
                },
                {
                  icon: Building2,
                  title: "Government Partnerships",
                  description: "Working with federal and regional governments on policy and programs",
                  examples: ["Ministry of Humanitarian Affairs", "Regional Administrations", "Local Councils"]
                },
                {
                  icon: Handshake,
                  title: "Civil Society",
                  description: "Partnering with local organizations and community groups",
                  examples: ["Local NGOs", "Community Organizations", "Women's Groups", "Youth Networks"]
                }
              ].map((partnership, index) => {
                const IconComponent = partnership.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                    className="bg-card border border-border rounded-2xl p-8 card-hover"
                  >
                    <div className="bg-cmme-light-blue p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="w-8 h-8 text-cmme-blue" />
                    </div>
                    <h4 className="text-xl font-semibold text-primary mb-4 text-center">{partnership.title}</h4>
                    <p className="text-muted-foreground mb-6 text-center">{partnership.description}</p>
                    <div className="space-y-2">
                      {partnership.examples.map((example, exampleIndex) => (
                        <div key={exampleIndex} className="bg-muted rounded-lg p-3 text-center">
                          <span className="text-sm font-medium">{example}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* How to Partner */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-gradient-to-r from-cmme-blue to-cmme-blue/90 text-white rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-center mb-8">How to Partner With CMME</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Initial Contact", description: "Reach out to discuss your organization's goals and interests" },
                { step: "2", title: "Assessment", description: "We evaluate alignment with our mission and capacity for collaboration" },
                { step: "3", title: "Planning", description: "Develop a partnership framework and implementation plan" },
                { step: "4", title: "Implementation", description: "Execute programs together with regular monitoring and evaluation" }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-white text-cmme-blue w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <h4 className="text-lg font-semibold mb-3">{step.title}</h4>
                  <p className="text-sm text-blue-100">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact for Partnership */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-muted/30 rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-primary mb-6">Ready to Partner?</h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              We welcome partnerships that align with our mission of empowering marginalized communities. 
              Contact us to explore collaboration opportunities.
            </p>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-6 border border-border">
                <h4 className="font-semibold text-primary mb-2">Partnership Inquiries</h4>
                <p className="text-muted-foreground">partnerships@cmme-somalia.org</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-border">
                <h4 className="font-semibold text-primary mb-2">Program Collaboration</h4>
                <p className="text-muted-foreground">programs@cmme-somalia.org</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipsSection;
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Building, Award, MapPin } from "lucide-react";

const WhoWeAreSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="who-we-are" ref={ref} className="py-20 bg-gradient-to-br from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-6">Who We Are</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            CMME was established in 1993 as a women-led rights-based organization operating in northern Somalia, especially Puntland regions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-card border border-border rounded-2xl p-8 shadow-[var(--shadow-medium)]">
              <div className="flex items-center mb-6">
                <Building className="w-8 h-8 text-cmme-blue mr-4" />
                <h3 className="text-2xl font-bold text-primary">Our Foundation</h3>
              </div>
              <p className="text-lg leading-relaxed mb-6">
                The Centre for Minority and Marginalized Empowerment (CMME) was established in 1993 
                as a women-led rights-based organization that operates in northern Somalia. We are 
                one of the most successful women-led organizations in Somalia with over 30 years 
                of successful interventions.
              </p>
              <p className="leading-relaxed">
                CMME has uplifted the lives of thousands of vulnerable Somali women and girls through 
                sustainable livelihoods, quality education, primary health care & WASH, democracy 
                and human rights, advocacy and legal assistance.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-cmme-light-blue rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold text-primary mb-6">Quick Facts</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Founded", value: "1993" },
                { label: "Headquarters", value: "Garowe, Puntland" },
                { label: "Liaison Office", value: "Mogadishu" },
                { label: "Field Offices", value: "5 locations" },
                { label: "Experience", value: "30+ years" },
                { label: "Focus Areas", value: "7 thematic programs" }
              ].map((fact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="bg-white rounded-lg p-4"
                >
                  <div className="text-sm font-medium text-muted-foreground">{fact.label}</div>
                  <div className="text-lg font-semibold text-primary">{fact.value}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-center text-primary mb-12">Our Organizational Strengths</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Proven Track Record",
                description: "Over 30 years of successful program implementation across Somalia's diverse regions."
              },
              {
                icon: Users,
                title: "Community-Centered",
                description: "Deep understanding of local contexts and strong relationships with communities."
              },
              {
                icon: MapPin,
                title: "Strategic Presence",
                description: "Offices in key locations enabling reach to vulnerable populations."
              },
              {
                icon: Building,
                title: "Institutional Capacity",
                description: "Robust systems, experienced staff, and strong partnerships."
              }
            ].map((strength, index) => {
              const IconComponent = strength.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="bg-card border border-border rounded-xl p-6 text-center card-hover"
                >
                  <div className="bg-cmme-light-orange p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-cmme-orange" />
                  </div>
                  <h4 className="text-lg font-semibold text-primary mb-3">{strength.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{strength.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhoWeAreSection;
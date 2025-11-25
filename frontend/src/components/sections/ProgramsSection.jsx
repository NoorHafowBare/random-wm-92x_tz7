import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Target, MapPin } from "lucide-react";

const ProgramsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="programs" ref={ref} className="py-20 bg-gradient-to-br from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-6">Programs & Impact</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive programs create lasting change in marginalized communities across Somalia
          </p>
        </motion.div>

        <div className="space-y-16">
          {/* Key Achievements */}
          <motion.div
            id="achievements"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card border border-border rounded-2xl p-8"
          >
            <div className="flex items-center mb-8">
              <Trophy className="w-8 h-8 text-cmme-orange mr-4" />
              <h3 className="text-2xl font-bold text-primary">Key Achievements</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { number: "15,000+", label: "Lives Impacted", description: "Direct beneficiaries reached through our programs" },
                { number: "2,500+", label: "Youth Trained", description: "Young people equipped with essential skills" },
                { number: "1,200+", label: "Families Supported", description: "Households receiving livelihood assistance" },
                { number: "50+", label: "Communities", description: "Villages and settlements served" }
              ].map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-cmme-blue mb-2">{achievement.number}</div>
                  <div className="text-lg font-semibold text-primary mb-2">{achievement.label}</div>
                  <div className="text-sm text-muted-foreground">{achievement.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Target Groups */}
          <motion.div
            id="target-groups"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-card rounded-2xl p-8 border border-border"
          >
            <div className="flex items-center mb-8">
              <Target className="w-8 h-8 text-cmme-blue mr-4" />
              <h3 className="text-2xl font-bold text-primary">Target Groups</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Internally Displaced Persons (IDPs)", description: "Comprehensive support for displaced families" },
                { title: "Women & Girls", description: "Empowerment and protection programs" },
                { title: "Youth", description: "Skills training and employment opportunities" },
                { title: "Minority Clans", description: "Rights advocacy and community support" },
                { title: "Persons with Disabilities", description: "Inclusive programming and accessibility" },
                { title: "Vulnerable Children", description: "Education and protection services" }
              ].map((group, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="bg-muted rounded-lg p-6"
                >
                  <h4 className="font-semibold text-primary mb-3">{group.title}</h4>
                  <p className="text-sm text-muted-foreground">{group.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Where We Work */}
          <motion.div
            id="locations"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-gradient-to-r from-cmme-blue to-cmme-blue/90 text-white rounded-2xl p-8"
          >
            <div className="flex items-center mb-8">
              <MapPin className="w-8 h-8 text-white mr-4" />
              <h3 className="text-2xl font-bold">Where We Work</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { region: "Banadir", cities: ["Mogadishu", "Dharkenley", "Hodan"] },
                { region: "Bay", cities: ["Baidoa", "Dinsor", "Qansax Dheere"] },
                { region: "Hiiraan", cities: ["Beledweyne", "Jalalaqsi", "Bulo Burto"] },
                { region: "Middle Shabelle", cities: ["Jowhar", "Cadale", "Balcad"] },
                { region: "Lower Shabelle", cities: ["Afgooye", "Qoryooley", "Wanla Weyn"] },
                { region: "Gedo", cities: ["Garbahaarey", "Doolow", "Luuq"] }
              ].map((location, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="bg-white/10 rounded-lg p-4"
                >
                  <h4 className="font-semibold text-white mb-3">{location.region}</h4>
                  <ul className="space-y-1">
                    {location.cities.map((city, cityIndex) => (
                      <li key={cityIndex} className="text-sm text-blue-100">• {city}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
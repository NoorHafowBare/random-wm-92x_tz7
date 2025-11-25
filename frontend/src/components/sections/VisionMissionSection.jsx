import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Eye, Target, Heart, Users } from "lucide-react";

const VisionMissionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="vision-mission" ref={ref} className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-6">Vision & Mission</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our vision and mission guide everything we do in empowering marginalized communities
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-cmme-blue to-cmme-blue/90 text-white rounded-2xl p-8 card-hover"
          >
            <div className="flex items-center mb-6">
              <div className="bg-white/20 p-4 rounded-full mr-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold">Our Vision</h3>
            </div>
            <p className="text-lg leading-relaxed text-blue-100">
              A Somalia where all minority and marginalized communities enjoy equal rights, 
              opportunities, and dignity; where their voices are heard, their contributions 
              are valued, and they participate fully in the social, economic, and political 
              life of the nation.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gradient-to-br from-cmme-orange to-cmme-orange/90 text-white rounded-2xl p-8 card-hover"
          >
            <div className="flex items-center mb-6">
              <div className="bg-white/20 p-4 rounded-full mr-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold">Our Mission</h3>
            </div>
            <p className="text-lg leading-relaxed text-orange-100">
              To empower minority and marginalized communities in Somalia through advocacy, 
              protection, capacity building, and sustainable development programs that promote 
              inclusion, equality, and social justice.
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-center text-primary mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: "Compassion",
                description: "We approach our work with empathy and understanding for those we serve.",
                color: "bg-red-100 text-red-600"
              },
              {
                icon: Users,
                title: "Inclusion",
                description: "We believe everyone deserves equal opportunities regardless of background.",
                color: "bg-blue-100 text-blue-600"
              },
              {
                icon: Target,
                title: "Accountability",
                description: "We are transparent and responsible in all our actions and decisions.",
                color: "bg-green-100 text-green-600"
              },
              {
                icon: Eye,
                title: "Integrity",
                description: "We maintain the highest ethical standards in everything we do.",
                color: "bg-purple-100 text-purple-600"
              }
            ].map((value, index) => {
              const IconComponent = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="bg-card border border-border rounded-xl p-6 text-center card-hover"
                >
                  <div className={`${value.color} p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-semibold text-primary mb-3">{value.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Goals */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-16 bg-muted/30 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-center text-primary mb-8">Our Strategic Goals</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Strengthen advocacy capabilities to influence policy change at local and national levels",
              "Expand protection services to reach more vulnerable communities across Somalia",
              "Build sustainable livelihoods and economic opportunities for marginalized groups"
            ].map((goal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                className="bg-card rounded-lg p-6 border border-border"
              >
                <div className="flex items-start">
                  <div className="bg-cmme-light-blue text-cmme-blue w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">
                    {index + 1}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{goal}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionMissionSection;
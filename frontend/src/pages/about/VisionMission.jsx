import { motion } from "framer-motion";
import { Eye, Target, Heart, Shield, Users, Globe } from "lucide-react";

const VisionMission = () => {
  const values = [
    {
      icon: Heart,
      title: "Inclusivity",
      description: "We believe in creating spaces where all voices are heard, valued, and respected, regardless of background or social status.",
      color: "text-red-600",
      bgColor: "bg-red-50"
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "We operate with transparency, accountability, and ethical standards in all our programs and partnerships.",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: Users,
      title: "Empowerment",
      description: "We focus on building local capacity and self-reliance, ensuring communities can sustain positive change independently.",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: Target,
      title: "Justice",
      description: "We advocate for equal rights, fair treatment, and systemic changes that address root causes of marginalization.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: Globe,
      title: "Sustainability",
      description: "We design programs that create lasting impact and build resilient communities capable of long-term development.",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50"
    },
    {
      icon: Heart,
      title: "Partnership",
      description: "We collaborate with diverse stakeholders to leverage collective expertise and maximize our positive impact.",
      color: "text-pink-600",
      bgColor: "bg-pink-50"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cmme-orange to-cmme-orange/90 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Vision & Mission</h1>
            <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto">
              Our guiding principles and aspirations that drive every program, 
              partnership, and advocacy effort at CMME
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-cmme-blue to-cmme-blue/80 text-white rounded-3xl p-10 card-hover"
            >
              <div className="flex items-center mb-8">
                <div className="bg-white/20 p-4 rounded-2xl mr-6">
                  <Eye className="w-12 h-12" />
                </div>
                <h2 className="text-3xl font-bold">Our Vision</h2>
              </div>
              <p className="text-xl leading-relaxed mb-8">
                A Somalia where all minorities and marginalized communities enjoy equal rights, 
                dignity, and opportunities for sustainable development, free from discrimination 
                and exclusion.
              </p>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold opacity-90">This vision encompasses:</h3>
                <ul className="space-y-2 opacity-80">
                  <li>• Equal access to basic services and opportunities</li>
                  <li>• Full participation in political and social processes</li>
                  <li>• Protection from all forms of discrimination</li>
                  <li>• Sustainable economic empowerment</li>
                  <li>• Preservation and respect for cultural diversity</li>
                </ul>
              </div>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-cmme-orange to-cmme-orange/80 text-white rounded-3xl p-10 card-hover"
            >
              <div className="flex items-center mb-8">
                <div className="bg-white/20 p-4 rounded-2xl mr-6">
                  <Target className="w-12 h-12" />
                </div>
                <h2 className="text-3xl font-bold">Our Mission</h2>
              </div>
              <p className="text-xl leading-relaxed mb-8">
                To empower minorities and marginalized communities in Somalia through advocacy, 
                protection, capacity building, and sustainable development programs that promote 
                inclusion, human rights, and social justice.
              </p>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold opacity-90">We achieve this through:</h3>
                <ul className="space-y-2 opacity-80">
                  <li>• Community-led development programs</li>
                  <li>• Rights-based advocacy and awareness</li>
                  <li>• Capacity building and skills training</li>
                  <li>• Protection and emergency response</li>
                  <li>• Strategic partnerships and collaboration</li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Core Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="section-title text-center mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
              These fundamental principles guide our work and shape our organizational culture, 
              ensuring that every action we take aligns with our commitment to positive change.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    className="bg-card border border-border rounded-2xl p-8 card-hover group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`w-16 h-16 ${value.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className={`w-8 h-8 ${value.color}`} />
                    </motion.div>
                    
                    <h3 className="text-xl font-semibold text-primary mb-4 group-hover:text-accent transition-colors">
                      {value.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Impact Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-20"
          >
            <div className="bg-gradient-to-r from-cmme-light-blue via-white to-cmme-light-orange rounded-3xl p-12 text-center">
              <h3 className="text-3xl font-bold text-primary mb-6">
                Turning Vision into Reality
              </h3>
              <p className="text-lg text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
                Since 2011, these values and principles have guided us in creating meaningful change 
                for over 2,000 individuals across 15+ communities in Somalia. Our commitment to these 
                ideals ensures that every program we implement brings us closer to realizing our vision 
                of an inclusive and equitable Somalia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary"
                >
                  See Our Impact
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-accent"
                >
                  Join Our Mission
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default VisionMission;
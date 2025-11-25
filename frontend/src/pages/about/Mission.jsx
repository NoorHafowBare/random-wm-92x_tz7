import { motion } from "framer-motion";
import { Target, Heart, Globe, Leaf } from "lucide-react";

const Mission = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-r from-recycle-green to-recycle-dark-green flex items-center justify-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-white px-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Mission</h1>
          <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto">
            A Cleaner Africa Through Smart Waste Management
          </p>
        </motion.div>
      </div>

      {/* Mission & Vision Cards */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-[var(--shadow-large)]"
            >
              <div className="flex items-center mb-6">
                <Target className="w-12 h-12 text-recycle-green mr-4" />
                <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To revolutionize waste management across Africa by providing smart, 
                efficient, and environmentally friendly solutions that empower communities, 
                reduce environmental impact, and create sustainable livelihoods.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-[var(--shadow-large)]"
            >
              <div className="flex items-center mb-6">
                <Globe className="w-12 h-12 text-recycle-green mr-4" />
                <h2 className="text-3xl font-bold text-foreground">Our Vision</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A continent where every community has access to clean, efficient waste 
                management services, contributing to a sustainable future and circular 
                economy that benefits all of Africa.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-muted/30 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Leaf className="w-12 h-12" />,
                title: "Sustainability",
                description: "Environmental responsibility in every action we take"
              },
              {
                icon: <Heart className="w-12 h-12" />,
                title: "Community First",
                description: "Putting local communities at the heart of our solutions"
              },
              {
                icon: <Target className="w-12 h-12" />,
                title: "Innovation",
                description: "Embracing technology to solve age-old challenges"
              },
              {
                icon: <Globe className="w-12 h-12" />,
                title: "Impact",
                description: "Creating measurable positive change across Africa"
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 text-center shadow-[var(--shadow-medium)]"
              >
                <div className="text-recycle-green mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mission;
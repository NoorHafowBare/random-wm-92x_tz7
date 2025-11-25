import { motion } from "framer-motion";
import { Leaf, Users, MapPin, TrendingUp } from "lucide-react";

const Impact = () => {
  const impactStats = [
    {
      icon: <Leaf className="w-8 h-8" />,
      number: "50,000",
      label: "Tons Diverted",
      description: "Waste diverted from landfills"
    },
    {
      icon: <Users className="w-8 h-8" />,
      number: "25,000",
      label: "Families Served",
      description: "Households using our services"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      number: "12",
      label: "Cities",
      description: "Across 8 African countries"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      number: "85%",
      label: "Recycling Rate",
      description: "Of collected materials recycled"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-[url('/lovable-uploads/225540ec-d7e2-4ed6-ba96-d442dfcf41b2.png')] bg-cover bg-center flex items-center justify-center">
        <div className="absolute inset-0 bg-recycle-green/70"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-white px-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Impact</h1>
          <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto">
            "Turning waste into opportunity across Africa"
          </p>
        </motion.div>
      </div>

      {/* Impact Stats */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Numbers Tell the Story</h2>
            <p className="text-xl text-muted-foreground">
              Real impact, measured and verified
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 text-center shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-300"
              >
                <div className="text-recycle-green mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-recycle-green mb-2">
                  {stat.label}
                </div>
                <p className="text-muted-foreground text-sm">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Environmental Impact */}
      <div className="bg-muted/30 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Environmental Impact</h2>
            <p className="text-xl text-muted-foreground">
              Creating a cleaner, healthier Africa
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="/lovable-uploads/a48ed01f-cd3e-4e84-bcc8-8034ce82a4a8.png"
                alt="Environmental impact"
                className="rounded-2xl shadow-[var(--shadow-large)]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold text-foreground">
                Measurable Environmental Benefits
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-green rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Carbon Reduction</h4>
                    <p className="text-muted-foreground">15,000 tons of CO₂ equivalent prevented from entering the atmosphere</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-green rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Water Conservation</h4>
                    <p className="text-muted-foreground">2.5 million liters saved through efficient recycling processes</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-green rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Land Preservation</h4>
                    <p className="text-muted-foreground">500 acres of land saved from becoming waste disposal sites</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Social Impact */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold text-foreground">
                Community Empowerment
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-goldfish rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Job Creation</h4>
                    <p className="text-muted-foreground">1,200 direct jobs created in waste collection and processing</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-goldfish rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Education Programs</h4>
                    <p className="text-muted-foreground">50,000 people educated about sustainable waste practices</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-recycle-goldfish rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">Health Improvements</h4>
                    <p className="text-muted-foreground">Reduced disease rates in communities with improved waste management</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="/lovable-uploads/3f225644-275c-4fef-b1c0-162d7e0bd537.png"
                alt="Community impact"
                className="rounded-2xl shadow-[var(--shadow-large)]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Impact;
import { motion } from "framer-motion";
import { Calculator, BarChart3, Leaf, Zap, Gamepad2 } from "lucide-react";
import WasteImpactCalculator from "../components/calculators/WasteImpactCalculator";
import WasteSortingGame from "../components/games/WasteSortingGame";
import VideoHeroSection from "../components/ui/VideoHeroSection";
import { useEffect } from "react";

const Tools = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section with Video Background */}
      <VideoHeroSection
        videoSrc={null}
        fallbackImage="/lovable-uploads/hero4.jpg"
        title="Interactive Tools"
        subtitle="Smart Solutions for Smart Decisions"
        description="Powerful calculators and tools to measure, plan, and optimize your environmental impact"
        height="h-[70vh]"
        overlayOpacity={0.7}
        textColor="black"
        primaryCTA={{
          text: "Explore Tools",
          onClick: () => document.getElementById('tools-grid')?.scrollIntoView({ behavior: 'smooth' }),
          className: "bg-recycle-green text-white hover:bg-recycle-dark-green"
        }}
        secondaryCTA={{
          text: "Learn More",
          onClick: () => window.location.href = "/about/story",
          className: "border-2 border-recycle-green text-recycle-green hover:bg-recycle-green hover:text-primary-foreground"
        }}
      />

      {/* Tools Grid */}
      <div id="tools-grid" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Available Tools</h2>
            <p className="text-xl text-muted-foreground">
              Explore our suite of interactive calculators and planning tools
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                icon: Calculator,
                title: "Impact Calculator",
                description: "Calculate environmental impact of your waste",
                status: "Active",
                color: "bg-green-500"
              },
              {
                icon: Gamepad2,
                title: "Sorting Game",
                description: "Learn waste sorting through interactive gameplay",
                status: "Active",
                color: "bg-purple-500"
              },
              {
                icon: BarChart3,
                title: "ROI Calculator",
                description: "Analyze cost savings and return on investment",
                status: "Coming Soon",
                color: "bg-blue-500"
              },
              {
                icon: Leaf,
                title: "Carbon Tracker",
                description: "Track and reduce your carbon footprint",
                status: "Coming Soon",
                color: "bg-emerald-500"
              }
            ].map((tool, index) => (
              <motion.div
                key={tool.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group border border-border"
              >
                <div className={`w-12 h-12 ${tool.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <tool.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{tool.title}</h3>
                <p className="text-muted-foreground mb-4">{tool.description}</p>
                <div className={`text-sm font-medium px-3 py-1 rounded-full inline-block ${
                  tool.status === 'Active' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                    : 'bg-secondary text-muted-foreground'
                }`}>
                  {tool.status}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Tools */}
      <div className="pb-20 space-y-20">
        <WasteImpactCalculator />
        <WasteSortingGame />
      </div>

      {/* Coming Soon Preview */}
      <div className="bg-gradient-to-r from-recycle-green/10 to-recycle-light-green/10 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">More Tools Coming Soon</h2>
            <p className="text-xl text-muted-foreground mb-8">
              We're constantly developing new tools to help you optimize your waste management strategy
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                "AI-Powered Waste Advisor",
                "Predictive Analytics Dashboard", 
                "Sustainability Goal Tracker"
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="p-4 bg-card/50 rounded-xl backdrop-blur-sm border border-border"
                >
                  <div className="text-lg font-semibold text-foreground">{feature}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Tools;

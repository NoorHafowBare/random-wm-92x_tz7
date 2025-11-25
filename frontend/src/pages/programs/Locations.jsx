import { useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Users, Building, Home } from "lucide-react";

const Locations = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const regions = [
    {
      name: "Gedo Region",
      capital: "Garbahaarrey",
      population: "500,000+",
      programs: ["Emergency Relief", "Education", "Health", "WASH"],
      description: "Our primary operational area focusing on refugee and IDP support along the Kenya-Somalia border.",
      beneficiaries: "25,000+",
      projects: 45,
      image: "/src/assets/gedo-relief.jpg"
    },
    {
      name: "Bay Region",
      capital: "Baidoa",
      population: "800,000+",
      programs: ["Livelihoods", "Protection", "Education", "Health"],
      description: "Agricultural hub where we support farming communities and displaced populations.",
      beneficiaries: "18,000+",
      projects: 32,
      image: "/src/assets/workshop.jpg"
    },
    {
      name: "Lower Shabelle",
      capital: "Merca",
      population: "600,000+",
      programs: ["Agriculture", "WASH", "Women Empowerment", "Youth"],
      description: "Coastal region with focus on agricultural development and women's cooperatives.",
      beneficiaries: "12,000+",
      projects: 28,
      image: "/src/assets/women-business.jpg"
    },
    {
      name: "Banaadir Region",
      capital: "Mogadishu",
      population: "2,000,000+",
      programs: ["Urban Development", "Education", "Health", "Youth"],
      description: "Capital region with urban-focused programs and advocacy initiatives.",
      beneficiaries: "15,000+",
      projects: 38,
      image: "/src/assets/success-story.jpg"
    }
  ];

  const operationalStats = [
    { icon: MapPin, number: "15+", label: "Active Regions", description: "Nationwide presence" },
    { icon: Building, number: "35", label: "Field Offices", description: "Strategic locations" },
    { icon: Users, number: "200+", label: "Local Staff", description: "Community-based team" },
    { icon: Home, number: "500+", label: "Communities", description: "Directly served" }
  ];

  const upcomingExpansions = [
    {
      region: "Hiraan",
      timeline: "2024 Q2",
      focus: "Drought response and resilience building",
      plannedBeneficiaries: "8,000+"
    },
    {
      region: "Middle Shabelle",
      timeline: "2024 Q3",
      focus: "Agricultural development and WASH",
      plannedBeneficiaries: "10,000+"
    },
    {
      region: "Galguduud",
      timeline: "2024 Q4",
      focus: "Education and child protection",
      plannedBeneficiaries: "6,000+"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-cmme-blue/10 to-cmme-orange/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold text-primary mb-6">
              Where We Work
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              CMME operates across multiple regions in Somalia, bringing hope and opportunity 
              to marginalized communities in both urban and rural areas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Operational Statistics */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {operationalStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 bg-card rounded-xl shadow-[var(--shadow-medium)] border border-border"
              >
                <div className="w-16 h-16 bg-cmme-light-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-cmme-blue" />
                </div>
                <h3 className="text-3xl font-bold text-primary mb-2">{stat.number}</h3>
                <h4 className="text-lg font-semibold text-primary mb-2">{stat.label}</h4>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Presence */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Our Regional Presence</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Strategic operations across key regions of Somalia
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {regions.map((region, index) => (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card rounded-xl shadow-[var(--shadow-medium)] border border-border overflow-hidden"
              >
                <div className="relative h-48">
                  <img
                    src={region.image}
                    alt={region.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-end">
                    <div className="p-6 text-white">
                      <h3 className="text-2xl font-bold mb-2">{region.name}</h3>
                      <p className="text-white/90">Capital: {region.capital}</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 bg-cmme-light-blue rounded-lg">
                      <div className="text-2xl font-bold text-cmme-blue">{region.beneficiaries}</div>
                      <div className="text-xs text-muted-foreground">Beneficiaries</div>
                    </div>
                    <div className="text-center p-3 bg-cmme-light-orange rounded-lg">
                      <div className="text-2xl font-bold text-cmme-orange">{region.projects}</div>
                      <div className="text-xs text-muted-foreground">Projects</div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {region.description}
                  </p>
                  
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Active Programs:</h4>
                    <div className="flex flex-wrap gap-2">
                      {region.programs.map((program, idx) => (
                        <span
                          key={idx}
                          className="bg-muted px-3 py-1 rounded-full text-sm text-muted-foreground"
                        >
                          {program}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expansion Plans */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Expansion Plans</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Growing our reach to serve more communities in need
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingExpansions.map((expansion, index) => (
              <motion.div
                key={expansion.region}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card p-6 rounded-xl shadow-[var(--shadow-medium)] border border-border text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cmme-blue to-cmme-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{expansion.region}</h3>
                <div className="bg-cmme-light-blue px-3 py-1 rounded-full text-sm font-medium text-cmme-blue mb-4 inline-block">
                  {expansion.timeline}
                </div>
                <p className="text-muted-foreground mb-4">{expansion.focus}</p>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <span className="text-sm font-medium text-primary">
                    Target: {expansion.plannedBeneficiaries}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-cmme-blue to-cmme-orange">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Support Our Expansion
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Help us reach more communities and expand our impact across Somalia
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/get-involved/donate"
                className="bg-white text-cmme-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Fund Our Growth
              </a>
              <a
                href="/get-involved/partner"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-cmme-blue transition-colors"
              >
                Partner With Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Locations;
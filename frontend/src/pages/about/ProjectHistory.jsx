import { motion } from "framer-motion";
import { Calendar, DollarSign, Users, MapPin } from "lucide-react";

const ProjectHistory = () => {
  const projects = [
    { 
      sn: 1, 
      name: "Provision of Basic Health Care in Yoombays village in Nugal Region", 
      year: "2002-2003", 
      donor: "CARE", 
      amount: "$41,421.00",
      image: "/lovable-uploads/a9c29c5a-2f7b-488a-9dc8-b2ff50b7145c.png"
    },
    { 
      sn: 2, 
      name: "Support sustainable livelihood in Eyl District", 
      year: "1993", 
      donor: "Diakonia", 
      amount: "$6,500",
      image: "/lovable-uploads/a48ed01f-cd3e-4e84-bcc8-8034ce82a4a8.png"
    },
    { 
      sn: 3, 
      name: "Strengthening livelihood in Dangorayo District", 
      year: "1994", 
      donor: "Care", 
      amount: "$6,500",
      image: "/lovable-uploads/225540ec-d7e2-4ed6-ba96-d442dfcf41b2.png"
    },
    { 
      sn: 4, 
      name: "Support promotion of alternative livelihood", 
      year: "1994", 
      donor: "Care", 
      amount: "$5,500",
      image: "/lovable-uploads/7843b097-eb9a-4fbd-878f-177f193a22d0.png"
    },
    { 
      sn: 5, 
      name: "Provision of learning and teaching materials to Schools in Puntland", 
      year: "1994", 
      donor: "UNICEF", 
      amount: "$3,700",
      image: "/lovable-uploads/673c2140-d220-4322-84b2-f4aabb5853ad.png"
    },
    { 
      sn: 6, 
      name: "Construction and rehabilitation of educational facilities in Garowe", 
      year: "2006", 
      donor: "CARE", 
      amount: "$34,786.42",
      image: "/lovable-uploads/a48ed01f-cd3e-4e84-bcc8-8034ce82a4a8.png"
    },
    { 
      sn: 7, 
      name: "Strengthen provision of primary Health care in Buurtinle", 
      year: "2006", 
      donor: "CARE", 
      amount: "$27,014.19",
      image: "/lovable-uploads/a9c29c5a-2f7b-488a-9dc8-b2ff50b7145c.png"
    },
    { 
      sn: 8, 
      name: "Provision of emergency Water Supply in Marreye village in Nugal", 
      year: "2006", 
      donor: "CARE", 
      amount: "$40,779.59",
      image: "/lovable-uploads/d8fac2f0-4be2-443f-8334-b9bea3e93036.png"
    },
    { 
      sn: 9, 
      name: "Construction of Emergency latrines in Marreye Village in Nugal", 
      year: "2006", 
      donor: "CARE", 
      amount: "$50,000",
      image: "/lovable-uploads/1b8e6333-9245-4550-900a-faae6f6ea307.png"
    },
    { 
      sn: 10, 
      name: "Construction of 20 unit of low cost construction in Marreeya", 
      year: "2006-2007", 
      donor: "CARE", 
      amount: "$140,104.50",
      image: "/lovable-uploads/c8a5b23b-4b72-49a5-bc22-7925b05ad05c.png"
    }
  ];

  const recentProjects = [
    { 
      sn: 65, 
      name: "Food Voucher Training", 
      year: "2015-2016", 
      donor: "WFP", 
      amount: "$246,910",
      image: "/lovable-uploads/f5fead14-388b-4a61-93ef-8071b1995e47.png"
    },
    { 
      sn: 66, 
      name: "Distribution of productive animals in bari region of puntland", 
      year: "2015-2016", 
      donor: "FAO", 
      amount: "$21,310",
      image: "/lovable-uploads/225540ec-d7e2-4ed6-ba96-d442dfcf41b2.png"
    },
    { 
      sn: 67, 
      name: "Food Voucher Training", 
      year: "2016-2017", 
      donor: "WFP", 
      amount: "$120,143",
      image: "/lovable-uploads/7843b097-eb9a-4fbd-878f-177f193a22d0.png"
    },
    { 
      sn: 68, 
      name: "Food Voucher Training", 
      year: "2019-2020", 
      donor: "WFP", 
      amount: "$150,044.97",
      image: "/lovable-uploads/3f225644-275c-4fef-b1c0-162d7e0bd537.png"
    }
  ];

  const totalAmount = [...projects, ...recentProjects].reduce((sum, project) => {
    const amount = parseFloat(project.amount.replace(/[$,]/g, ''));
    return sum + amount;
  }, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cmme-blue to-cmme-blue/90 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Project History</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              30 years of successful interventions and partnerships across Somalia
            </p>
          </motion.div>
        </div>
      </section>

      {/* Summary Statistics */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid md:grid-cols-4 gap-6 mb-16"
          >
            <div className="bg-card border border-border rounded-xl p-6 text-center">
              <Calendar className="w-8 h-8 text-cmme-blue mx-auto mb-3" />
              <div className="text-3xl font-bold text-cmme-blue mb-2">68+</div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            
            <div className="bg-card border border-border rounded-xl p-6 text-center">
              <DollarSign className="w-8 h-8 text-cmme-orange mx-auto mb-3" />
              <div className="text-3xl font-bold text-cmme-orange mb-2">${(totalAmount / 1000000).toFixed(1)}M+</div>
              <div className="text-muted-foreground">Total Investment</div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 text-center">
              <Users className="w-8 h-8 text-cmme-blue mx-auto mb-3" />
              <div className="text-3xl font-bold text-cmme-blue mb-2">17+</div>
              <div className="text-muted-foreground">Partner Organizations</div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 text-center">
              <MapPin className="w-8 h-8 text-cmme-orange mx-auto mb-3" />
              <div className="text-3xl font-bold text-cmme-orange mb-2">30+</div>
              <div className="text-muted-foreground">Years of Service</div>
            </div>
          </motion.div>

          {/* Early Projects (1993-2010) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="section-title text-center mb-12">Early Projects (1993-2010)</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.sn}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="bg-card border border-border rounded-xl overflow-hidden card-hover"
                >
                  <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${project.image})` }}>
                    <div className="h-full bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                      <div className="text-white">
                        <div className="text-sm font-medium mb-1">{project.year}</div>
                        <div className="text-lg font-semibold">{project.donor}</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-primary mb-3 line-clamp-2">{project.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground text-sm">Project #{project.sn}</span>
                      <span className="font-semibold text-cmme-orange">{project.amount}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Projects (2015-2020) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="section-title text-center mb-12">Recent Projects (2015-2020)</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {recentProjects.map((project, index) => (
                <motion.div
                  key={project.sn}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="bg-card border border-border rounded-xl overflow-hidden card-hover"
                >
                  <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${project.image})` }}>
                    <div className="h-full bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                      <div className="text-white">
                        <div className="text-sm font-medium mb-1">{project.year}</div>
                        <div className="text-lg font-semibold">{project.donor}</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-primary mb-3">{project.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground text-sm">Project #{project.sn}</span>
                      <span className="font-semibold text-cmme-orange">{project.amount}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProjectHistory;
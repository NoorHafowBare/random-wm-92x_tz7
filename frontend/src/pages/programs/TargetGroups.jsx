import { useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Heart, Shield, Home, GraduationCap, HandHeart } from "lucide-react";

const TargetGroups = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const targetGroups = [
    {
      icon: Users,
      title: "Minority Communities",
      description: "Ethnic and religious minorities facing discrimination and exclusion",
      beneficiaries: "15,000+",
      programs: ["Legal advocacy", "Cultural preservation", "Economic integration", "Community dialogues"],
      color: "cmme-blue",
      image: "/src/assets/women-business.jpg"
    },
    {
      icon: Heart,
      title: "Women & Girls",
      description: "Empowering women and girls through education, healthcare, and economic opportunities",
      beneficiaries: "20,000+",
      programs: ["Maternal health", "Girls' education", "Women's cooperatives", "GBV prevention"],
      color: "cmme-orange",
      image: "/src/assets/success-story.jpg"
    },
    {
      icon: GraduationCap,
      title: "Children & Youth",
      description: "Supporting vulnerable children and youth with education and life skills",
      beneficiaries: "12,000+",
      programs: ["Primary education", "Vocational training", "Child protection", "Youth leadership"],
      color: "green-600",
      image: "/src/assets/youth-training.jpg"
    },
    {
      icon: Home,
      title: "Internally Displaced Persons",
      description: "Providing essential services to families displaced by conflict and climate",
      beneficiaries: "8,000+",
      programs: ["Emergency shelter", "Food security", "Healthcare access", "Livelihood restoration"],
      color: "purple-600",
      image: "/src/assets/workshop.jpg"
    },
    {
      icon: Shield,
      title: "Vulnerable Families",
      description: "Supporting families facing extreme poverty and social exclusion",
      beneficiaries: "10,000+",
      programs: ["Cash transfers", "Nutrition support", "Psychosocial care", "Community integration"],
      color: "red-600",
      image: "/src/assets/gedo-relief.jpg"
    },
    {
      icon: HandHeart,
      title: "Persons with Disabilities",
      description: "Ensuring inclusion and accessibility for persons with disabilities",
      beneficiaries: "3,000+",
      programs: ["Assistive devices", "Inclusive education", "Skills training", "Advocacy"],
      color: "indigo-600",
      image: "/src/assets/workshop.jpg"
    }
  ];

  const impactStats = [
    { number: "68,000+", label: "Total Beneficiaries", description: "Across all target groups" },
    { number: "95%", label: "Program Satisfaction", description: "Based on community feedback" },
    { number: "15", label: "Active Regions", description: "Nationwide coverage" },
    { number: "85%", label: "Women Participation", description: "In leadership roles" }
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
              Who We Serve
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              CMME focuses on empowering marginalized and vulnerable communities across Somalia, 
              ensuring no one is left behind in our development efforts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 bg-card rounded-xl shadow-[var(--shadow-medium)] border border-border"
              >
                <h3 className="text-3xl font-bold text-cmme-blue mb-2">{stat.number}</h3>
                <h4 className="text-lg font-semibold text-primary mb-2">{stat.label}</h4>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Groups */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Our Target Communities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We work with the most vulnerable populations to ensure inclusive development
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {targetGroups.map((group, index) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card rounded-xl shadow-[var(--shadow-medium)] border border-border overflow-hidden"
              >
                <div className="relative h-48">
                  <img
                    src={group.image}
                    alt={group.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-end">
                    <div className="p-6 text-white">
                      <div className={`w-12 h-12 bg-${group.color} rounded-lg flex items-center justify-center mb-3`}>
                        <group.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{group.title}</h3>
                      <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                        {group.beneficiaries} reached
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {group.description}
                  </p>
                  
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Key Programs:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {group.programs.map((program, idx) => (
                        <div
                          key={idx}
                          className="bg-muted/50 px-3 py-2 rounded-lg text-sm text-muted-foreground"
                        >
                          • {program}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-primary mb-6">Our Inclusive Approach</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-cmme-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-2">Community-Led Solutions</h3>
                    <p className="text-muted-foreground">Empowering communities to identify and address their own challenges</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-cmme-orange rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-2">Rights-Based Programming</h3>
                    <p className="text-muted-foreground">Ensuring all interventions respect and promote human rights</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-2">Sustainable Impact</h3>
                    <p className="text-muted-foreground">Building long-term capacity for continued progress</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-cmme-light-blue to-cmme-light-orange p-8 rounded-xl"
            >
              <h3 className="text-2xl font-bold text-primary mb-6">Join Our Mission</h3>
              <p className="text-muted-foreground mb-6">
                Help us reach more vulnerable communities and create lasting change in Somalia.
              </p>
              <div className="space-y-4">
                <a
                  href="/get-involved/volunteer"
                  className="block w-full bg-cmme-blue text-white py-3 px-6 rounded-lg font-semibold text-center hover:bg-cmme-blue/90 transition-colors"
                >
                  Volunteer With Us
                </a>
                <a
                  href="/get-involved/partner"
                  className="block w-full border-2 border-cmme-blue text-cmme-blue py-3 px-6 rounded-lg font-semibold text-center hover:bg-cmme-blue hover:text-white transition-colors"
                >
                  Partner With Us
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TargetGroups;
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Award, Users, MapPin, Calendar, TrendingUp, Heart } from "lucide-react";

const Achievements = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const keyStats = [
    { icon: Users, number: "50,000+", label: "Lives Impacted", description: "Individuals directly benefited from our programs" },
    { icon: MapPin, number: "15+", label: "Regions Served", description: "Active presence across Somalia" },
    { icon: Calendar, number: "13+", label: "Years of Service", description: "Continuous commitment since 2011" },
    { icon: Heart, number: "200+", label: "Community Projects", description: "Successful initiatives completed" }
  ];

  const milestones = [
    {
      year: "2011",
      title: "Foundation & First Steps",
      description: "CMME was established with a vision to empower marginalized communities in Somalia.",
      image: "/src/assets/youth-training.jpg"
    },
    {
      year: "2015",
      title: "Expanding Our Reach",
      description: "Extended operations to multiple regions, focusing on minority rights and protection.",
      image: "/src/assets/women-business.jpg"
    },
    {
      year: "2018",
      title: "Major Impact Milestone",
      description: "Reached 25,000 beneficiaries through comprehensive livelihood and education programs.",
      image: "/src/assets/workshop.jpg"
    },
    {
      year: "2023",
      title: "Digital Transformation",
      description: "Launched digital platforms and modernized service delivery for greater impact.",
      image: "/src/assets/success-story.jpg"
    }
  ];

  const achievements = [
    {
      category: "Education",
      title: "Educational Access Initiative",
      impact: "Built 25 community schools and trained 150 teachers",
      beneficiaries: "12,000 children",
      icon: "📚"
    },
    {
      category: "Health",
      title: "Healthcare Improvement Program",
      impact: "Established 10 health clinics and mobile health units",
      beneficiaries: "30,000 individuals",
      icon: "🏥"
    },
    {
      category: "Livelihoods",
      title: "Economic Empowerment Project",
      impact: "Provided vocational training and microfinance",
      beneficiaries: "8,000 families",
      icon: "💼"
    },
    {
      category: "WASH",
      title: "Clean Water Access Program",
      impact: "Installed 50 water points and sanitation facilities",
      beneficiaries: "25,000 people",
      icon: "💧"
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
              Our Key Achievements
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Over a decade of transformative impact in empowering marginalized communities 
              across Somalia through sustainable development initiatives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyStats.map((stat, index) => (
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

      {/* Timeline Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Our Journey</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Key milestones that have shaped our organization and impact
            </p>
          </motion.div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1">
                  <div className="bg-cmme-orange text-white px-4 py-2 rounded-full text-sm font-bold inline-block mb-4">
                    {milestone.year}
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-4">{milestone.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                </div>
                <div className="flex-1">
                  <img
                    src={milestone.image}
                    alt={milestone.title}
                    className="w-full h-64 object-cover rounded-xl shadow-[var(--shadow-medium)]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Achievements */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Program Impact</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Detailed achievements across our core thematic areas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card p-8 rounded-xl shadow-[var(--shadow-medium)] border border-border"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-cmme-orange mb-2">
                      {achievement.category}
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-3">
                      {achievement.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{achievement.impact}</p>
                    <div className="bg-cmme-light-blue p-3 rounded-lg">
                      <span className="text-sm font-medium text-cmme-blue">
                        Beneficiaries: {achievement.beneficiaries}
                      </span>
                    </div>
                  </div>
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
              Join Us in Making a Difference
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Help us continue our mission of empowering marginalized communities
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/get-involved/donate"
                className="bg-white text-cmme-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Donate Now
              </a>
              <a
                href="/get-involved/volunteer"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-cmme-blue transition-colors"
              >
                Volunteer With Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Achievements;
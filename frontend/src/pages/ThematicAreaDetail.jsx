import { useEffect } from "react";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import { Shield, Heart, Briefcase, Droplets, GraduationCap, Activity, Users, Target, TrendingUp } from "lucide-react";

const ThematicAreaDetail = () => {
  const { area } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const thematicAreas = {
    "minority-rights": {
      title: "Minority Rights",
      icon: Shield,
      color: "cmme-blue",
      description: "Protecting and promoting the rights of ethnic and religious minorities in Somalia through advocacy, legal support, and community empowerment.",
      image: "/src/assets/women-business.jpg",
      overview: "Our Minority Rights program focuses on ensuring equal participation and protection for marginalized ethnic and religious communities across Somalia. We work to eliminate discrimination and promote inclusive governance.",
      objectives: [
        "Advocate for minority inclusion in governance structures",
        "Provide legal aid and protection services",
        "Promote interfaith and intercultural dialogue",
        "Build capacity of minority community leaders"
      ],
      activities: [
        "Legal advocacy and rights awareness campaigns",
        "Community dialogue forums and peace building",
        "Capacity building for minority leaders",
        "Documentation of violations and advocacy"
      ],
      impact: {
        beneficiaries: "15,000+",
        communities: "50+",
        trained: "200+ leaders",
        cases: "150+ legal cases"
      }
    },
    "protection": {
      title: "Protection",
      icon: Heart,
      color: "red-600",
      description: "Safeguarding vulnerable populations, especially women and children, from violence, exploitation, and abuse through comprehensive protection services.",
      image: "/src/assets/success-story.jpg",
      overview: "Our Protection program provides critical services to survivors of gender-based violence, child abuse, and other forms of harm. We focus on prevention, response, and recovery support.",
      objectives: [
        "Prevent and respond to gender-based violence",
        "Protect children from abuse and exploitation",
        "Provide psychosocial support to survivors",
        "Strengthen community protection mechanisms"
      ],
      activities: [
        "Safe spaces and women's centers",
        "Psychosocial support and counseling",
        "Community awareness campaigns",
        "Capacity building for protection actors"
      ],
      impact: {
        beneficiaries: "8,000+",
        survivors: "500+ supported",
        spaces: "12 safe spaces",
        awareness: "25,000+ reached"
      }
    },
    "livelihoods": {
      title: "Livelihoods",
      icon: Briefcase,
      color: "green-600",
      description: "Empowering communities through sustainable livelihood opportunities, skills training, and economic development initiatives.",
      image: "/src/assets/workshop.jpg",
      overview: "Our Livelihoods program helps families achieve economic stability through vocational training, microfinance, and small business support, focusing on women and youth empowerment.",
      objectives: [
        "Provide vocational and business skills training",
        "Support microfinance and savings groups",
        "Create employment opportunities",
        "Promote sustainable agricultural practices"
      ],
      activities: [
        "Vocational training centers",
        "Microfinance and savings groups",
        "Small business development support",
        "Agricultural extension services"
      ],
      impact: {
        beneficiaries: "12,000+",
        trained: "2,500+ people",
        businesses: "800+ supported",
        groups: "150+ savings groups"
      }
    },
    "wash": {
      title: "WASH",
      icon: Droplets,
      color: "blue-600",
      description: "Improving access to clean water, sanitation, and hygiene services in underserved communities across Somalia.",
      image: "/src/assets/gedo-relief.jpg",
      overview: "Our WASH program addresses the critical need for clean water and sanitation facilities, while promoting hygiene practices to prevent waterborne diseases and improve health outcomes.",
      objectives: [
        "Increase access to safe drinking water",
        "Improve sanitation facilities and practices",
        "Promote hygiene education and behavior change",
        "Build local capacity for WASH management"
      ],
      activities: [
        "Water point construction and rehabilitation",
        "Sanitation facility construction",
        "Hygiene promotion campaigns",
        "Community-led total sanitation"
      ],
      impact: {
        beneficiaries: "25,000+",
        waterPoints: "50+ constructed",
        latrines: "200+ built",
        trained: "500+ hygiene promoters"
      }
    },
    "education": {
      title: "Education",
      icon: GraduationCap,
      color: "purple-600",
      description: "Ensuring quality education access for marginalized children and adults through formal and non-formal learning opportunities.",
      image: "/src/assets/youth-training.jpg",
      overview: "Our Education program removes barriers to learning for the most vulnerable children and provides adult literacy programs, with special focus on girls' education and inclusive practices.",
      objectives: [
        "Increase school enrollment and retention",
        "Improve quality of education delivery",
        "Promote girls' education and gender equality",
        "Provide adult literacy and numeracy programs"
      ],
      activities: [
        "School construction and rehabilitation",
        "Teacher training and capacity building",
        "Girls' education scholarship programs",
        "Adult literacy classes"
      ],
      impact: {
        beneficiaries: "18,000+",
        students: "15,000+ enrolled",
        teachers: "300+ trained",
        schools: "25+ supported"
      }
    },
    "health": {
      title: "Health",
      icon: Activity,
      color: "cmme-orange",
      description: "Strengthening health systems and improving health outcomes for marginalized communities through integrated health services.",
      image: "/src/assets/women-business.jpg",
      overview: "Our Health program focuses on primary healthcare delivery, maternal and child health, nutrition, and health system strengthening in underserved areas.",
      objectives: [
        "Improve access to quality healthcare services",
        "Reduce maternal and child mortality",
        "Address malnutrition and promote good nutrition",
        "Strengthen community health systems"
      ],
      activities: [
        "Mobile health clinics and outreach",
        "Maternal and child health services",
        "Nutrition screening and treatment",
        "Community health worker training"
      ],
      impact: {
        beneficiaries: "20,000+",
        consultations: "50,000+ provided",
        mothers: "2,000+ supported",
        workers: "150+ trained"
      }
    }
  };

  const currentArea = thematicAreas[area

  if (!currentArea) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-primary mb-4">Area Not Found</h1>
          <button onClick={() => window.history.back()} className="btn-primary">
            ← Back
          </button>
        </div>
      </div>
    );
  }

  const IconComponent = currentArea.icon;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="absolute inset-0">
          <img
            src={currentArea.image}
            alt={currentArea.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <div className={`w-20 h-20 bg-${currentArea.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
              <IconComponent className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6">{currentArea.title}</h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              {currentArea.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-bold text-primary mb-6">Program Overview</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {currentArea.overview}
                </p>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-card p-6 rounded-xl shadow-[var(--shadow-medium)] border border-border"
            >
              <h3 className="text-xl font-bold text-primary mb-6">Impact at a Glance</h3>
              <div className="space-y-4">
                {Object.entries(currentArea.impact).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="text-muted-foreground capitalize">{key}</span>
                    <span className="font-bold text-cmme-blue">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Objectives & Activities */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-primary mb-6">Key Objectives</h2>
              <div className="space-y-4">
                {currentArea.objectives.map((objective, index) => (
                  <div key={index} className="flex gap-4">
                    <div className={`w-8 h-8 bg-${currentArea.color} rounded-full flex items-center justify-center flex-shrink-0 mt-1`}>
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-muted-foreground">{objective}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-primary mb-6">Key Activities</h2>
              <div className="space-y-4">
                {currentArea.activities.map((activity, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-2 h-2 bg-cmme-orange rounded-full mt-3 flex-shrink-0"></div>
                    <p className="text-muted-foreground">{activity}</p>
                  </div>
                ))}
              </div>
            </motion.div>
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
              Support Our {currentArea.title} Program
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Help us expand our impact and reach more communities in need
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/get-involved/donate"
                className="bg-white text-cmme-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Donate Now
              </a>
              <button
                onClick={() => window.history.back()}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-cmme-blue transition-colors"
              >
                ← Back to Overview
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ThematicAreaDetail;
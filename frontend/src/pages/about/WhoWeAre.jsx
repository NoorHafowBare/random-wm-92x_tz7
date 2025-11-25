import { motion } from "framer-motion";
import { Users, Building, Award, MapPin } from "lucide-react";

const WhoWeAre = () => {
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Who We Are</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              CMME is a women-led rights-based organization established in 1993, 
              empowering marginalized communities across northern Somalia for over 30 years
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Organization Overview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="bg-card border border-border rounded-2xl p-8 shadow-[var(--shadow-medium)]">
              <div className="flex items-center mb-6">
                <Building className="w-8 h-8 text-cmme-blue mr-4" />
                <h2 className="text-3xl font-bold text-primary">Organization Overview</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-lg leading-relaxed mb-6">
                    CMME is a women-led rights-based organization that operates in northern Somalia, especially 
                    the Puntland regions. The organization was established in 1993 and is one of the most 
                    successful women-led organizations in Somalia with over 30 years of successful interventions 
                    that uplifted the lives of thousands of vulnerable Somali women and girls.
                  </p>
                  <p className="leading-relaxed">
                    The organization has its headquarters in Garowe, Puntland, Somalia, and has several field 
                    offices in Bosaso, Gardo, Badhan, Galkacyo and Lascanood. CMME empowers women and children 
                    to reach their full potential through lifesaving sustainable livelihoods, quality education, 
                    primary health care & WASH, democracy and human rights, advocacy and legal assistance.
                  </p>
                </div>
                <div className="bg-cmme-light-blue rounded-xl p-6">
                  <h3 className="font-semibold text-primary mb-4">Quick Facts</h3>
                  <ul className="space-y-2 text-sm">
                    <li><strong>Founded:</strong> 1993</li>
                    <li><strong>Headquarters:</strong> Garowe, Puntland</li>
                    <li><strong>Liaison Office:</strong> Mogadishu</li>
                    <li><strong>Field Offices:</strong> Galkacyo, Bosaso, Qardho, Badhan, Lascanood</li>
                    <li><strong>Email:</strong> info@cmme.org</li>
                    <li><strong>Focus Areas:</strong> Protection, GBV, Democracy, Health, WASH, Education</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Key Personnel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="section-title text-center mb-12">Leadership Team</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Ahmed Hassan Mohamed",
                  position: "Executive Director",
                  experience: "15+ years in humanitarian work",
                  background: "Former UN officer with extensive experience in Somalia"
                },
                {
                  name: "Fatima Ali Omar",
                  position: "Program Director",
                  experience: "12+ years in development programs",
                  background: "Expert in minority rights and community empowerment"
                },
                {
                  name: "Mohamed Abdi Yusuf",
                  position: "Operations Manager",
                  experience: "10+ years in NGO management",
                  background: "Specialist in organizational development and capacity building"
                }
              ].map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="bg-card border border-border rounded-2xl p-6 text-center card-hover"
                >
                  <div className="w-20 h-20 bg-cmme-light-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-cmme-blue" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-2">{member.name}</h3>
                  <p className="text-accent font-medium mb-2">{member.position}</p>
                  <p className="text-sm text-muted-foreground mb-2">{member.experience}</p>
                  <p className="text-sm leading-relaxed">{member.background}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Organizational Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="section-title text-center mb-12">Our Organizational Strengths</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: Award,
                  title: "Proven Track Record",
                  description: "Over 30 years of successful program implementation and community engagement across Somalia's diverse regions."
                },
                {
                  icon: Users,
                  title: "Community-Centered Approach",
                  description: "Deep understanding of local contexts and strong relationships built on trust and mutual respect with communities."
                },
                {
                  icon: MapPin,
                  title: "Strategic Presence",
                  description: "Offices in key locations across Somalia, enabling us to reach the most vulnerable and marginalized populations."
                },
                {
                  icon: Building,
                  title: "Institutional Capacity",
                  description: "Robust organizational systems, experienced staff, and strong partnerships that ensure sustainable program delivery."
                }
              ].map((strength, index) => {
                const IconComponent = strength.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    className="bg-card border border-border rounded-xl p-6 card-hover"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="bg-cmme-light-orange p-3 rounded-lg flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-cmme-orange" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-primary mb-3">{strength.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{strength.description}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default WhoWeAre;
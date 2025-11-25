import { motion } from "framer-motion";
import { Building, Users, Mail, MapPin, Award, Globe, Heart, Target } from "lucide-react";

const OrganizationProfile = () => {
  const donors = [
    "WFP", "FAO", "Care", "GIZ", "World Vision", "IRC", "Islamic Relief", 
    "ADRA", "DIAKONIA", "UNCHR", "NRC", "DRC", "OXFAM", "SNC", "ICRC", "UNDP", "SCI"
  ];

  const objectives = [
    {
      title: "Women Empowerment",
      description: "To increase the social, economic, and political participation of women, fostering gender equality, and improving the overall well-being and rights of women in the country",
      icon: Users
    },
    {
      title: "Livelihood and Food Security", 
      description: "To improve access to sustainable livelihoods, enhancing food security, and building resilience against shocks like drought, conflict, and economic instability",
      icon: Heart
    },
    {
      title: "WASH",
      description: "To improve access to clean and safe water, adequate sanitation facilities, and promote hygiene practices, particularly in vulnerable communities affected by conflict, displacement, and drought",
      icon: Globe
    },
    {
      title: "Education",
      description: "To ensure equitable access to quality education for all, particularly in underserved and conflict-affected areas, increasing school enrollment for marginalized groups",
      icon: Target
    },
    {
      title: "Protection",
      description: "To safeguard the rights and well-being of vulnerable populations, particularly women and girls, IDPs, disabled persons and minority groups",
      icon: Award
    }
  ];

  const targetBeneficiaries = [
    {
      title: "Vulnerable Women and Girls",
      description: "Those who face increased risks due to social, economic, or environmental factors, with limited access to essential resources and protections",
      image: "/lovable-uploads/f5fead14-388b-4a61-93ef-8071b1995e47.png"
    },
    {
      title: "Internally Displaced Persons (IDPs)",
      description: "Individuals forced to leave their homes due to conflict, violence, or disasters but remain within Somalia's borders",
      image: "/lovable-uploads/1b8e6333-9245-4550-900a-faae6f6ea307.png"
    },
    {
      title: "Women-led Civil Society Organizations",
      description: "Non-governmental groups managed by women, focusing on gender equality and women's empowerment initiatives",
      image: "/lovable-uploads/d8fac2f0-4be2-443f-8334-b9bea3e93036.png"
    },
    {
      title: "Disabled Persons",
      description: "Individuals with physical, mental, sensory, or intellectual impairments facing barriers to full participation in society",
      image: "/lovable-uploads/c8a5b23b-4b72-49a5-bc22-7925b05ad05c.png"
    },
    {
      title: "Minority Communities",
      description: "Groups from non-dominant clans facing social, economic, or political marginalization and limited access to resources",
      image: "/lovable-uploads/7843b097-eb9a-4fbd-878f-177f193a22d0.png"
    }
  ];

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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Organization Profile</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive overview of CMME's mission, objectives, and organizational capacity
            </p>
          </motion.div>
        </div>
      </section>

      {/* Basic Information */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="section-title text-center mb-12">Basic Information</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <Building className="w-6 h-6 text-cmme-blue mr-3" />
                  <h3 className="font-semibold text-primary">Established</h3>
                </div>
                <p className="text-2xl font-bold text-cmme-blue">1993</p>
              </div>
              
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-cmme-blue mr-3" />
                  <h3 className="font-semibold text-primary">Headquarters</h3>
                </div>
                <p className="text-lg font-semibold">Garowe, Puntland</p>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <Building className="w-6 h-6 text-cmme-blue mr-3" />
                  <h3 className="font-semibold text-primary">Liaison Office</h3>
                </div>
                <p className="text-lg font-semibold">Mogadishu</p>
                <p className="text-sm text-muted-foreground mt-2">+252-615-712-069</p>
              </div>

              <div className="bg-card border border-border rounded-xl p-6 md:col-span-2">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-cmme-blue mr-3" />
                  <h3 className="font-semibold text-primary">Field Offices</h3>
                </div>
                <p className="text-lg">Galkacyo, Bosaso, Qardho, Badhan, and Lascanood</p>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <Mail className="w-6 h-6 text-cmme-blue mr-3" />
                  <h3 className="font-semibold text-primary">Email</h3>
                </div>
                <p className="text-lg">info@cmme.org</p>
              </div>
            </div>
          </motion.div>

          {/* About CMME */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="section-title text-center mb-12">About CMME</h2>
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed mb-6">
                  CMME is a women-led rights-based organization that operates in northern Somalia, especially 
                  the Puntland regions. The organization was established in 1993 and is one of the most 
                  successfully women-led organizations in Somalia with over 30 years of successful interventions 
                  that uplifted the lives of thousands of vulnerable Somali women and girls.
                </p>
                
                <p className="text-lg leading-relaxed mb-6">
                  The organization was founded by a group of like-minded Somali women who saw the suffering 
                  and burden women and children were experiencing in Somalia as a result of over three decades 
                  of instability occasioned by war, inter-clan conflicts and natural disasters.
                </p>

                <p className="text-lg leading-relaxed mb-6">
                  CMME is mainly involved in empowering Somali women and girls, aiming for gender equality 
                  and the eradication of all forms of discrimination against women and children. Over the years, 
                  CMME has built leadership capacity of women to build a cadre of leadership that is knowledgeable 
                  and sensitive to the concerns and needs of vulnerable women and their communities.
                </p>

                <p className="text-lg leading-relaxed">
                  CMME is a partner with notable donors such Humanitarian Fund (SHF) who ranks the 
                  organization as medium risk in its latest organization assessment conducted in 2024, the highest 
                  and strongest category for local national organizations.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Donors */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="section-title text-center mb-12">Our Donors & Partners</h2>
            <div className="bg-card border border-border rounded-xl p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {donors.map((donor, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.05 }}
                    className="bg-cmme-light-blue text-center py-3 px-4 rounded-lg"
                  >
                    <span className="font-medium text-cmme-blue">{donor}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Objectives */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="section-title text-center mb-12">Our Objectives</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {objectives.map((objective, index) => {
                const IconComponent = objective.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    className="bg-card border border-border rounded-xl p-6 card-hover"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="bg-cmme-light-orange p-3 rounded-lg flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-cmme-orange" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-primary mb-3">{objective.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{objective.description}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Target Beneficiaries */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h2 className="section-title text-center mb-12">Target Beneficiaries</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {targetBeneficiaries.map((beneficiary, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="bg-card border border-border rounded-xl overflow-hidden card-hover"
                >
                  <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${beneficiary.image})` }}>
                    <div className="h-full bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                      <h3 className="text-white font-semibold text-lg">{beneficiary.title}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-muted-foreground leading-relaxed">{beneficiary.description}</p>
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

export default OrganizationProfile;
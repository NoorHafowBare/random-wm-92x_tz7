import { motion } from "framer-motion";
import { Linkedin, Mail, MapPin } from "lucide-react";

const Team = () => {
  const teamMembers = [
    {
      name: "Amina Okafor",
      role: "CEO & Co-Founder",
      bio: "Environmental engineer with 10+ years experience in sustainable development across Africa.",
      image: "/lovable-uploads/d8fac2f0-4be2-443f-8334-b9bea3e93036.png",
      linkedin: "#",
      email: "amina@recyclersmart.com",
      location: "Lagos, Nigeria"
    },
    {
      name: "Kwame Asante",
      role: "CTO & Co-Founder",
      bio: "Tech entrepreneur passionate about using technology to solve environmental challenges.",
      image: "/lovable-uploads/f5fead14-388b-4a61-93ef-8071b1995e47.png",
      linkedin: "#",
      email: "kwame@recyclersmart.com",
      location: "Accra, Ghana"
    },
    {
      name: "Fatima Al-Rashid",
      role: "Head of Operations",
      bio: "Operations expert with extensive experience in logistics and supply chain management.",
      image: "/lovable-uploads/c8a5b23b-4b72-49a5-bc22-7925b05ad05c.png",
      linkedin: "#",
      email: "fatima@recyclersmart.com",
      location: "Cairo, Egypt"
    },
    {
      name: "John Mbeki",
      role: "Head of Sustainability",
      bio: "Environmental scientist dedicated to creating circular economy solutions for Africa.",
      image: "/lovable-uploads/1b8e6333-9245-4550-900a-faae6f6ea307.png",
      linkedin: "#",
      email: "john@recyclersmart.com",
      location: "Cape Town, South Africa"
    },
    {
      name: "Aisha Mohamed",
      role: "Community Relations Manager",
      bio: "Community development specialist focused on grassroots engagement and education.",
      image: "/lovable-uploads/7843b097-eb9a-4fbd-878f-177f193a22d0.png",
      linkedin: "#",
      email: "aisha@recyclersmart.com",
      location: "Nairobi, Kenya"
    }
  ];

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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Team</h1>
          <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto">
            Meet the passionate individuals driving Africa's waste revolution
          </p>
        </motion.div>
      </div>

      {/* Team Grid */}
      <div className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Leadership Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our diverse team brings together expertise from across Africa, united by a 
              common vision of sustainable waste management.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden shadow-[var(--shadow-large)] hover:shadow-[var(--shadow-extra-large)] transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-recycle-green font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {member.bio}
                  </p>
                  
                  <div className="flex items-center text-xs text-muted-foreground mb-4">
                    <MapPin className="w-3 h-3 mr-1" />
                    {member.location}
                  </div>
                  
                  <div className="flex space-x-3">
                    <a
                      href={member.linkedin}
                      className="p-2 bg-recycle-light-green text-recycle-green rounded-lg hover:bg-recycle-green hover:text-white transition-colors duration-200"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="p-2 bg-recycle-light-goldfish text-recycle-goldfish rounded-lg hover:bg-recycle-goldfish hover:text-white transition-colors duration-200"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Join Us Section */}
      <div className="bg-recycle-green py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Join Our Mission</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              We're always looking for passionate individuals who want to make a 
              difference in Africa's environmental future.
            </p>
            <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-200 font-medium">
              View Open Positions
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Team;
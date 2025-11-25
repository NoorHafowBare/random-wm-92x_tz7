import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, Users, Eye, Target, Award } from "lucide-react";

const About = () => {
  const [activeDropdown, setActiveDropdown] = useState("who-we-are");

  const sections = [
    {
      id: "who-we-are",
      title: "Who We Are",
      icon: Users,
      content: (
        <div className="space-y-6">
          <p className="text-lg leading-relaxed">
            CMME is a women-led rights-based organization that operates in northern Somalia, especially 
            the Puntland regions. The organization was established in 1993 and is one of the most 
            successfully women-led organizations in Somalia with over 30 years of successful interventions 
            that uplifted the lives of thousands of vulnerable Somali women and girls.
          </p>
          <p className="leading-relaxed">
            The organization was founded by a group of like-minded Somali women who saw the suffering 
            and burden women and children were experiencing in Somalia as a result of over three decades 
            of instability occasioned by war, inter-clan conflicts and natural disasters. CMME is mainly 
            involved in empowering Somali women and girls, aiming for gender equality and the eradication 
            of all forms of discrimination against women and children.
          </p>
          <div className="bg-cmme-light-blue rounded-lg p-6">
            <h4 className="font-semibold text-primary mb-3">Organization Details</h4>
            <ul className="space-y-2 text-sm">
              <li><strong>Established:</strong> 1993</li>
              <li><strong>Headquarters:</strong> Garowe, Puntland</li>
              <li><strong>Liaison Office:</strong> Mogadishu</li>
              <li><strong>Field Offices:</strong> Galkacyo, Bosaso, Qardho, Badhan, Lascanood</li>
              <li><strong>Email:</strong> info@cmme.org</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: "organization-profile",
      title: "Organization Profile",
      icon: Award,
      content: (
        <div className="space-y-6">
          <p className="text-lg leading-relaxed">
            Comprehensive overview of CMME's organizational capacity, target beneficiaries, 
            objectives, and partnership network built over 30 years of dedicated service.
          </p>
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="font-semibold text-primary mb-3">Key Highlights</h4>
            <ul className="space-y-2">
              <li>• Women-led organization with 30+ years of experience</li>
              <li>• Ranked as medium risk by Somali Humanitarian Fund (SHF) - highest category for local organizations</li>
              <li>• Strong financial and accountability systems in place</li>
              <li>• Partnership with 17+ international donors and agencies</li>
              <li>• Focus on Protection, GBV, Democracy, Health, WASH, Education, and Legal Assistance</li>
            </ul>
          </div>
          <div className="text-center">
            <a 
              href="/about/organization-profile" 
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>View Full Profile</span>
              <ChevronDown className="w-4 h-4 rotate-90" />
            </a>
          </div>
        </div>
      )
    },
    {
      id: "project-history",
      title: "Project History",
      icon: Award,
      content: (
        <div className="space-y-6">
          <p className="text-lg leading-relaxed">
            Explore CMME's comprehensive project portfolio spanning over 30 years, 
            featuring 68+ successful initiatives with international partners and donors.
          </p>
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="font-semibold text-primary mb-3">Project Portfolio Highlights</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium mb-2">Early Projects (1993-2010)</h5>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Healthcare infrastructure development</li>
                  <li>• Education facilities construction</li>
                  <li>• WASH and sanitation projects</li>
                  <li>• Livelihood support programs</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Recent Projects (2015-2020)</h5>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Food voucher training programs</li>
                  <li>• Livestock distribution initiatives</li>
                  <li>• Vocational skills development</li>
                  <li>• Emergency response interventions</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="text-center">
            <a 
              href="/about/project-history" 
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>View Complete Project History</span>
              <ChevronDown className="w-4 h-4 rotate-90" />
            </a>
          </div>
        </div>
      )
    },
    {
      id: "vision-mission",
      title: "Vision & Mission",
      icon: Eye,
      content: (
        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-cmme-blue to-cmme-blue/80 text-white rounded-2xl p-8">
              <div className="flex items-center mb-4">
                <Eye className="w-8 h-8 mr-3" />
                <h4 className="text-xl font-bold">Our Vision</h4>
              </div>
              <p className="leading-relaxed">
                A Somalia where all minorities and marginalized communities enjoy equal rights, 
                dignity, and opportunities for sustainable development, free from discrimination 
                and exclusion.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-cmme-orange to-cmme-orange/80 text-white rounded-2xl p-8">
              <div className="flex items-center mb-4">
                <Target className="w-8 h-8 mr-3" />
                <h4 className="text-xl font-bold">Our Mission</h4>
              </div>
              <p className="leading-relaxed">
                To empower minorities and marginalized communities in Somalia through advocacy, 
                protection, capacity building, and sustainable development programs that promote 
                inclusion, human rights, and social justice.
              </p>
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-2xl p-8">
            <h4 className="text-xl font-semibold mb-6 flex items-center">
              <Award className="w-6 h-6 mr-3 text-accent" />
              Core Values
            </h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Inclusivity", desc: "Ensuring all voices are heard and valued" },
                { title: "Integrity", desc: "Operating with transparency and accountability" },
                { title: "Empowerment", desc: "Building capacity and self-reliance" },
                { title: "Justice", desc: "Advocating for equal rights and fair treatment" },
                { title: "Sustainability", desc: "Creating lasting positive change" },
                { title: "Partnership", desc: "Collaborating for greater impact" }
              ].map((value, index) => (
                <div key={index} className="text-center">
                  <h5 className="font-semibold text-primary mb-2">{value.title}</h5>
                  <p className="text-sm text-muted-foreground">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: "governance",
      title: "Governance Structure",
      icon: Award,
      content: (
        <div className="space-y-8">
          <p className="text-lg leading-relaxed">
            CMME operates under a robust governance structure that ensures accountability, 
            transparency, and effective decision-making in all our operations and programs.
          </p>
          
          <div className="grid gap-6">
            {[
              {
                title: "Board of Directors",
                description: "Provides strategic oversight and policy direction",
                members: "7 members representing diverse expertise and communities"
              },
              {
                title: "Executive Management",
                description: "Responsible for day-to-day operations and program implementation",
                members: "Executive Director and senior management team"
              },
              {
                title: "Advisory Council",
                description: "Community leaders and subject matter experts providing guidance",
                members: "Representatives from minority communities and technical experts"
              },
              {
                title: "Program Teams",
                description: "Specialized teams implementing sector-specific programs",
                members: "Field coordinators, program officers, and community liaisons"
              }
            ].map((structure, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6">
                <h4 className="text-lg font-semibold text-primary mb-3">{structure.title}</h4>
                <p className="text-muted-foreground mb-2">{structure.description}</p>
                <p className="text-sm text-accent font-medium">{structure.members}</p>
              </div>
            ))}
          </div>
        </div>
      )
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About CMME</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Dedicated to empowering marginalized communities and promoting inclusive 
              development in Somalia since 2011
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {sections.map((section, index) => {
              const IconComponent = section.icon;
              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-soft)]"
                >
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === section.id ? null : section.id)}
                    className="w-full px-8 py-6 flex items-center justify-between hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-cmme-light-blue p-3 rounded-lg">
                        <IconComponent className="w-6 h-6 text-cmme-blue" />
                      </div>
                      <h3 className="text-xl font-semibold text-left">{section.title}</h3>
                    </div>
                    <ChevronDown 
                      className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${
                        activeDropdown === section.id ? "rotate-180" : ""
                      }`} 
                    />
                  </button>
                  
                  <motion.div
                    initial={false}
                    animate={{
                      height: activeDropdown === section.id ? "auto" : 0,
                      opacity: activeDropdown === section.id ? 1 : 0
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8">
                      {section.content}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
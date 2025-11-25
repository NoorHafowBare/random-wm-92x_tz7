import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Building, Heart, Users, Globe, Mail, Phone, Send } from "lucide-react";

const Partner = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    organizationName: "",
    contactName: "",
    email: "",
    phone: "",
    partnershipType: "",
    message: ""
  });

  const partnershipTypes = [
    {
      icon: Building,
      title: "Institutional Partnerships",
      description: "Collaborate with government agencies, international organizations, and NGOs",
      benefits: ["Joint program implementation", "Resource sharing", "Policy advocacy", "Capacity building"],
      color: "cmme-blue"
    },
    {
      icon: Heart,
      title: "Corporate Partnerships",
      description: "Partner with businesses for sustainable development and CSR initiatives",
      benefits: ["Employee engagement", "Skills-based volunteering", "Financial support", "Innovation solutions"],
      color: "cmme-orange"
    },
    {
      icon: Users,
      title: "Community Partnerships",
      description: "Work with local community organizations and traditional leaders",
      benefits: ["Local expertise", "Cultural understanding", "Community trust", "Grassroots networks"],
      color: "green-600"
    },
    {
      icon: Globe,
      title: "International Partnerships",
      description: "Global alliances for knowledge sharing and program scaling",
      benefits: ["Best practice sharing", "Technical expertise", "Funding opportunities", "Global networks"],
      color: "purple-600"
    }
  ];

  const currentPartners = [
    { name: "UNHCR", type: "UN Agency", focus: "Refugee Protection" },
    { name: "WHO", type: "UN Agency", focus: "Health Systems" },
    { name: "UNICEF", type: "UN Agency", focus: "Child Protection" },
    { name: "WFP", type: "UN Agency", focus: "Food Security" },
    { name: "Save the Children", type: "International NGO", focus: "Education" },
    { name: "Oxfam", type: "International NGO", focus: "WASH" },
    { name: "Local Government", type: "Government", focus: "Policy Implementation" },
    { name: "Community Leaders", type: "Community", focus: "Local Governance" }
  ];

  const handleInputChange = (e<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Partnership inquiry submitted:", formData);
    alert("Thank you for your interest! We'll contact you within 48 hours.");
  };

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
              Partner With Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Join forces with CMME to create sustainable impact for marginalized communities. 
              Together, we can achieve more than we ever could alone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Partnership Opportunities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore different ways to collaborate with us for maximum impact
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partnershipTypes.map((partnership, index) => (
              <motion.div
                key={partnership.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card p-8 rounded-xl shadow-[var(--shadow-medium)] border border-border"
              >
                <div className={`w-16 h-16 bg-${partnership.color} rounded-xl flex items-center justify-center mb-6`}>
                  <partnership.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{partnership.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {partnership.description}
                </p>
                <div>
                  <h4 className="font-semibold text-primary mb-3">Key Benefits:</h4>
                  <ul className="space-y-2">
                    {partnership.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-2 h-2 bg-cmme-orange rounded-full mr-3"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Our Partners</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're proud to work alongside these organizations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentPartners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-card p-6 rounded-xl shadow-[var(--shadow-medium)] border border-border text-center"
              >
                <h3 className="text-lg font-bold text-primary mb-2">{partner.name}</h3>
                <div className="text-sm text-cmme-blue font-medium mb-2">{partner.type}</div>
                <div className="text-xs text-muted-foreground">{partner.focus}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Form */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Start a Partnership</h2>
            <p className="text-lg text-muted-foreground">
              Ready to collaborate? Fill out the form below and we'll get back to you
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card p-8 rounded-xl shadow-[var(--shadow-medium)] border border-border"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="organizationName" className="block text-sm font-medium text-primary mb-2">
                    Organization Name *
                  </label>
                  <input
                    type="text"
                    id="organizationName"
                    name="organizationName"
                    value={formData.organizationName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contactName" className="block text-sm font-medium text-primary mb-2">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    id="contactName"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-primary mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="partnershipType" className="block text-sm font-medium text-primary mb-2">
                  Partnership Type *
                </label>
                <select
                  id="partnershipType"
                  name="partnershipType"
                  value={formData.partnershipType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                  required
                >
                  <option value="">Select partnership type</option>
                  <option value="institutional">Institutional Partnership</option>
                  <option value="corporate">Corporate Partnership</option>
                  <option value="community">Community Partnership</option>
                  <option value="international">International Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                  placeholder="Tell us about your organization and how you'd like to partner with us..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-cmme-blue text-white py-4 px-6 rounded-lg font-semibold hover:bg-cmme-blue/90 transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Submit Partnership Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gradient-to-r from-cmme-blue to-cmme-orange">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Let's Build Something Great Together
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Have questions about partnerships? Get in touch with our team
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <div className="flex items-center gap-3 text-white">
                <Mail className="w-5 h-5" />
                <span>partnerships@cmme.org</span>
              </div>
              <div className="flex items-center gap-3 text-white">
                <Phone className="w-5 h-5" />
                <span>+252 61 484 4488</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Partner;